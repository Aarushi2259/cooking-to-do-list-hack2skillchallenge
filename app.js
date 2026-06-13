// QuickBite — App Controller (UI ↔ Engine)
import { generateMealPlan, buildGroceryList, checkBudget, applyBudgetMode, getSubstitutionTable, getSuggestedTimes } from './engine.js';

// State
let currentPlan = null;
let currentGrocery = null;
let currentDiet = 'none';
let currentBudget = 200;
let budgetModeOn = false;

// DOM refs
const form = document.getElementById('planForm');
const results = document.getElementById('results');
const mealPlansEl = document.getElementById('mealPlans');
const groceryListEl = document.getElementById('groceryList');
const budgetSummaryEl = document.getElementById('budgetSummary');
const budgetSwapsEl = document.getElementById('budgetSwaps');
const subTableBody = document.getElementById('subTableBody');
const budgetToggle = document.getElementById('budgetToggle');
const regenBtn = document.getElementById('regenBtn');

// Time pill selection
const timePills = document.querySelectorAll('.time-pill');
let selectedTime = 30;
timePills.forEach(pill => {
  pill.addEventListener('click', () => {
    timePills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    selectedTime = parseInt(pill.dataset.time);
  });
});

// Form submit
form.addEventListener('submit', (e) => {
  e.preventDefault();
  runPlan();
});

// Regenerate
regenBtn.addEventListener('click', () => runPlan());

// Budget mode toggle
budgetToggle.addEventListener('click', () => {
  budgetModeOn = !budgetModeOn;
  budgetToggle.classList.toggle('active', budgetModeOn);
  budgetToggle.setAttribute('aria-checked', budgetModeOn);
  if (budgetModeOn) {
    const { plan, oldCost, newCost } = applyBudgetMode(currentPlan, currentDiet);
    renderMeals(plan);
    const newGrocery = buildGroceryList(plan, getPantry());
    renderGrocery(newGrocery);
    renderBudgetSummary(newGrocery.totalCost, currentBudget);
    renderSubstitutions(newGrocery.items);
  } else {
    renderAll();
  }
});

function getPantry() {
  const raw = document.getElementById('pantry').value;
  return raw.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
}

function runPlan() {
  const people = parseInt(document.getElementById('numPeople').value) || 2;
  currentBudget = parseInt(document.getElementById('budget').value) || 200;
  currentDiet = document.getElementById('diet').value;
  const pantry = getPantry();
  budgetModeOn = false;
  budgetToggle.classList.remove('active');
  budgetToggle.setAttribute('aria-checked', 'false');

  currentPlan = generateMealPlan(people, currentBudget, currentDiet, selectedTime, pantry);

  // Check if any meals found
  if (!currentPlan.breakfast && !currentPlan.lunch && !currentPlan.dinner) {
    results.classList.add('show');
    mealPlansEl.innerHTML = `<div class="no-meals"><span class="icon">😕</span>No recipes found for your filters.<br/>Try increasing cooking time or changing dietary preference.</div>`;
    groceryListEl.innerHTML = '';
    budgetSummaryEl.innerHTML = '';
    budgetSwapsEl.innerHTML = '';
    subTableBody.innerHTML = '';
    return;
  }

  renderAll();
  results.classList.add('show');
  results.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderAll() {
  const pantry = getPantry();
  renderMeals(currentPlan);
  currentGrocery = buildGroceryList(currentPlan, pantry);
  renderGrocery(currentGrocery);
  renderBudgetSummary(currentGrocery.totalCost, currentBudget);

  // Auto budget check
  const budgetCheck = checkBudget(currentGrocery, currentBudget, currentDiet);
  renderBudgetSwaps(budgetCheck);

  renderSubstitutions(currentGrocery.items);
}

// ===== RENDERERS =====

function renderMeals(plan) {
  const times = getSuggestedTimes();
  const mealOrder = [
    { key: 'breakfast', label: 'Breakfast', icon: '🌅', time: times.breakfast },
    { key: 'lunch', label: 'Lunch', icon: '☀️', time: times.lunch },
    { key: 'dinner', label: 'Dinner', icon: '🌙', time: times.dinner }
  ];

  let html = '';
  for (const m of mealOrder) {
    const recipe = plan[m.key];
    if (!recipe) continue;
    html += `
      <div class="meal-card">
        <div class="meal-card__header">
          <div class="meal-card__name">${m.icon} ${m.label}: ${recipe.name}</div>
          <div class="meal-card__meta">
            <span>⏱️ ~${recipe.adjustedTime} min</span>
            <span>🕐 Start by ${m.time}</span>
          </div>
        </div>
        <ol class="steps">
          ${recipe.steps.map(s => `<li>${s}</li>`).join('')}
        </ol>
      </div>
    `;
  }
  mealPlansEl.innerHTML = html;
}

function renderGrocery(grocery) {
  const catLabels = {
    vegetables: '🥬 Vegetables',
    dairy: '🥛 Dairy & Eggs',
    grains: '🌾 Grains & Lentils',
    spices: '🧂 Spices & Seasonings',
    oils: '🫗 Oils',
    other: '📦 Other'
  };

  let html = '';
  for (const [cat, items] of Object.entries(grocery.grouped)) {
    html += `<div class="grocery-category">
      <div class="grocery-category__title">${catLabels[cat] || cat}</div>`;
    for (const item of items) {
      html += `
        <div class="grocery-item">
          <span class="grocery-item__name">${item.name}</span>
          <span class="grocery-item__qty">${item.totalQty} ${item.unit}</span>
          <span class="grocery-item__cost">₹${item.totalCost}</span>
        </div>`;
    }
    html += `</div>`;
  }
  groceryListEl.innerHTML = html;
}

function renderBudgetSummary(totalCost, budget) {
  const remaining = budget - totalCost;
  const isOk = remaining >= 0;

  budgetSummaryEl.innerHTML = `
    <div class="budget-box">
      <div class="budget-stat budget-stat--accent">
        <div class="budget-stat__label">Your Budget</div>
        <div class="budget-stat__value">₹${budget}</div>
      </div>
      <div class="budget-stat ${isOk ? 'budget-stat--ok' : 'budget-stat--over'}">
        <div class="budget-stat__label">Estimated Cost</div>
        <div class="budget-stat__value">₹${totalCost}</div>
      </div>
      <div class="budget-stat ${isOk ? 'budget-stat--ok' : 'budget-stat--over'}">
        <div class="budget-stat__label">${isOk ? 'Remaining' : 'Over Budget By'}</div>
        <div class="budget-stat__value">${isOk ? '' : '+'}₹${Math.abs(remaining)}</div>
      </div>
      <div class="budget-stat budget-stat--accent">
        <div class="budget-stat__label">Status</div>
        <div class="budget-stat__value" style="font-size:1.1rem;">${isOk ? '✅ Within Budget' : '⚠️ Over Budget'}</div>
      </div>
    </div>
  `;
}

function renderBudgetSwaps(budgetCheck) {
  if (!budgetCheck.isOverBudget || budgetCheck.swaps.length === 0) {
    budgetSwapsEl.innerHTML = '';
    return;
  }

  let html = `<p style="font-size:0.88rem; color:var(--red); margin-bottom:12px; font-weight:500;">
    💡 Suggested swaps to save ₹${budgetCheck.oldCost - budgetCheck.newCost}:</p>`;

  for (const swap of budgetCheck.swaps) {
    html += `
      <div class="budget-swap">
        <span>${swap.original} (₹${swap.originalCost})</span>
        <span class="budget-swap__arrow">→</span>
        <span>${swap.replacement} (₹${swap.replacementCost})</span>
        <span class="budget-swap__saving">Save ₹${swap.saving}</span>
      </div>`;
  }

  html += `<p style="font-size:0.85rem; color:var(--text-dim); margin-top:10px;">
    New estimated cost: <strong style="color:var(--green);">₹${budgetCheck.newCost}</strong>
    (was ₹${budgetCheck.oldCost})</p>`;

  budgetSwapsEl.innerHTML = html;
}

function renderSubstitutions(items) {
  const table = getSubstitutionTable(items, currentDiet);
  let html = '';
  for (const row of table) {
    html += `
      <tr>
        <td>${row.ingredient}</td>
        <td>${row.sub1.name}<span class="sub-note">${row.sub1.note}</span></td>
        <td>${row.sub2.name}<span class="sub-note">${row.sub2.note}</span></td>
      </tr>`;
  }
  subTableBody.innerHTML = html || '<tr><td colspan="3" style="color:var(--text-dim); text-align:center; padding:20px;">No substitutions needed.</td></tr>';
}
