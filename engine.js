// QuickBite — Core Engine
import { recipes } from './data/recipes.js';
import { ingredients, substitutions, budgetSwaps } from './data/ingredients.js';

// Pick one random recipe per meal slot, filtered by diet + time
export function generateMealPlan(people, budget, diet, maxTime, pantryList) {
  const eligible = recipes.filter(r => {
    const dietOk = diet === 'none' || r.diet.includes(diet);
    const timeOk = r.time <= maxTime;
    return dietOk && timeOk;
  });

  const pick = (meal) => {
    const pool = eligible.filter(r => r.meal === meal);
    if (pool.length === 0) return null;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const plan = {
    breakfast: pick('breakfast'),
    lunch: pick('lunch'),
    dinner: pick('dinner')
  };

  // Scale ingredients for number of people
  for (const meal of Object.values(plan)) {
    if (!meal) continue;
    const scale = people / meal.servesBase;
    meal.scaledIngredients = meal.ingredients.map(ing => ({
      ...ing,
      qty: Math.ceil(ing.qty * scale * 10) / 10
    }));
    // Add buffer time for beginners
    meal.adjustedTime = meal.time + 10;
  }

  return plan;
}

// Build grocery list, subtracting pantry items
export function buildGroceryList(mealPlan, pantryList) {
  const pantryNorm = pantryList.map(p => p.toLowerCase().trim()).filter(Boolean);
  const agg = {}; // id -> { ...info, totalQty, totalCost }

  for (const meal of Object.values(mealPlan)) {
    if (!meal) continue;
    for (const ing of meal.scaledIngredients) {
      const info = ingredients[ing.id];
      if (!info) continue;
      if (info.price === 0) continue; // skip water
      // Check if user already has this
      const inPantry = pantryNorm.some(p =>
        info.name.toLowerCase().includes(p) || ing.id.replace(/_/g, ' ').includes(p)
      );
      if (inPantry) continue;

      if (!agg[ing.id]) {
        agg[ing.id] = { id: ing.id, name: info.name, category: info.category, unit: ing.unit, totalQty: 0, totalCost: 0, pricePerUnit: info.price, expensive: info.expensive };
      }
      agg[ing.id].totalQty += ing.qty;
      agg[ing.id].totalCost += ing.qty * info.price;
    }
  }

  // Round quantities nicely
  for (const item of Object.values(agg)) {
    item.totalQty = Math.ceil(item.totalQty * 10) / 10;
    item.totalCost = Math.round(item.totalCost);
  }

  // Group by category
  const grouped = {};
  const order = ['vegetables', 'dairy', 'grains', 'spices', 'oils', 'other'];
  for (const cat of order) grouped[cat] = [];
  for (const item of Object.values(agg)) {
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(item);
  }
  // Remove empty categories
  for (const cat of Object.keys(grouped)) {
    if (grouped[cat].length === 0) delete grouped[cat];
  }

  const totalCost = Object.values(agg).reduce((s, i) => s + i.totalCost, 0);
  return { grouped, totalCost, items: Object.values(agg) };
}

// Check budget and suggest swaps if over
export function checkBudget(groceryList, budget, diet) {
  const { totalCost, items } = groceryList;
  if (totalCost <= budget) {
    return { isOverBudget: false, oldCost: totalCost, newCost: totalCost, swaps: [] };
  }

  // Find swappable expensive items
  const swaps = [];
  let saved = 0;
  const sortedByPrice = [...items].sort((a, b) => b.totalCost - a.totalCost);

  for (const item of sortedByPrice) {
    if (swaps.length >= 6) break; // max 2 per meal = 6
    const cheaperId = budgetSwaps[item.id];
    if (!cheaperId) continue;
    const cheaperInfo = ingredients[cheaperId];
    if (!cheaperInfo) continue;
    // Diet safety check
    if (diet !== 'none' && !cheaperInfo.dietSafe.includes(diet)) continue;

    const oldItemCost = item.totalCost;
    const newItemCost = Math.round(item.totalQty * cheaperInfo.price);
    const saving = oldItemCost - newItemCost;
    if (saving > 0) {
      swaps.push({
        original: item.name,
        originalCost: oldItemCost,
        replacement: cheaperInfo.name,
        replacementCost: newItemCost,
        saving
      });
      saved += saving;
    }
  }

  return { isOverBudget: true, oldCost: totalCost, newCost: totalCost - saved, swaps };
}

// Budget mode — swap all expensive items for cheap ones
export function applyBudgetMode(mealPlan, diet) {
  const newPlan = JSON.parse(JSON.stringify(mealPlan));
  let oldTotal = 0, newTotal = 0;

  for (const meal of Object.values(newPlan)) {
    if (!meal) continue;
    meal.scaledIngredients = meal.scaledIngredients.map(ing => {
      const info = ingredients[ing.id];
      const oldCost = ing.qty * (info?.price || 0);
      oldTotal += oldCost;

      const swapId = budgetSwaps[ing.id];
      if (swapId) {
        const swapInfo = ingredients[swapId];
        if (swapInfo && (diet === 'none' || swapInfo.dietSafe.includes(diet))) {
          const newCost = ing.qty * swapInfo.price;
          newTotal += newCost;
          return { ...ing, id: swapId, originalId: ing.id };
        }
      }
      newTotal += oldCost;
      return ing;
    });
  }

  return { plan: newPlan, oldCost: Math.round(oldTotal), newCost: Math.round(newTotal) };
}

// Build substitution table for all grocery items
export function getSubstitutionTable(groceryItems, diet) {
  const table = [];
  for (const item of groceryItems) {
    const subs = substitutions[item.id];
    if (!subs || subs.length < 2) continue;

    const filtered = subs.filter(s => {
      const info = ingredients[s.id];
      return info && (diet === 'none' || info.dietSafe.includes(diet));
    });

    if (filtered.length >= 2) {
      table.push({
        ingredient: item.name,
        sub1: { name: ingredients[filtered[0].id]?.name || filtered[0].id, note: filtered[0].note },
        sub2: { name: ingredients[filtered[1].id]?.name || filtered[1].id, note: filtered[1].note }
      });
    } else if (filtered.length === 1) {
      table.push({
        ingredient: item.name,
        sub1: { name: ingredients[filtered[0].id]?.name || filtered[0].id, note: filtered[0].note },
        sub2: { name: "—", note: "No safe substitute available for your diet." }
      });
    }
  }
  return table;
}

// Suggest cooking start times based on typical Indian meal schedule
export function getSuggestedTimes() {
  return { breakfast: "8:00 AM", lunch: "12:00 PM", dinner: "7:30 PM" };
}
