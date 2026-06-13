# 🍳 QuickBite — Cooking To-Do List

**Simple meals, smart budget.** A single-page web app that helps budget-conscious users plan daily meals with grocery lists, substitutions, and budget tracking.

Built for the **Hack2Skill Challenge**.

## Features

- 🍽️ **Daily Meal Plan** — Breakfast, Lunch & Dinner with step-by-step instructions (≤5 steps each)
- 🛒 **Smart Grocery List** — Grouped by category, subtracts ingredients you already have
- 🔄 **Substitution Guide** — 2 alternatives per ingredient with taste/texture notes
- 💰 **Budget Mode** — Auto-swaps expensive items for cheaper ones
- ⚠️ **Over-Budget Alerts** — Suggests ingredient swaps with cost comparison
- 🥬 **Diet Filters** — Veg, Vegan, Jain, No Onion-Garlic
- 🖨️ **Print-Friendly** — Clean print layout for grocery lists
- 📱 **Responsive** — Works on mobile and desktop

## Tech Stack

- **HTML5** + **Vanilla CSS** + **Vanilla JavaScript (ES Modules)**
- Zero dependencies. No npm. No build step.

## How to Run

```bash
# 1. Clone the repo
git clone https://github.com/Aarushi2259/cooking-to-do-list-hack2skillchallenge.git
cd cooking-to-do-list-hack2skillchallenge

# 2. Start a local server (any one of these)
python -m http.server 3000
# or
npx -y http-server . -p 3000

# 3. Open browser
# Go to http://localhost:3000
```

> **Note:** You need a local server because the app uses ES Modules. Opening `index.html` directly won't work.

## Project Structure

```
├── index.html          # Single page app
├── styles.css          # Premium dark theme + responsive + print styles
├── app.js              # UI controller
├── engine.js           # Core logic (meal plan, grocery, budget, substitutions)
└── data/
    ├── recipes.js      # 12 Indian recipes (beginner-friendly)
    └── ingredients.js  # Ingredient registry + prices + substitution map
```

## Indian-Focused

- All recipes use common Indian kitchen ingredients
- Prices in ₹ (Indian Rupee metro averages)
- Diet options include Jain and No Onion-Garlic
- Plain language — no cooking jargon
