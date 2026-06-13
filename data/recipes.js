// QuickBite — Recipe Database (Indian household, beginner-friendly)
export const recipes = [
  // ===== BREAKFAST =====
  {
    id: "poha", name: "Poha (Flattened Rice)", meal: "breakfast", time: 15,
    servesBase: 2, diet: ["none","veg","vegan","no-onion-garlic"],
    ingredients: [
      { id: "poha", qty: 2, unit: "cups" },
      { id: "onion", qty: 1, unit: "piece" },
      { id: "green_chili", qty: 1, unit: "piece" },
      { id: "peanuts", qty: 2, unit: "tbsp" },
      { id: "turmeric", qty: 0.5, unit: "tsp" },
      { id: "oil", qty: 2, unit: "tbsp" },
      { id: "salt", qty: 0.5, unit: "tsp" },
      { id: "lemon", qty: 1, unit: "piece" }
    ],
    steps: [
      "Wash 2 cups poha in water gently, drain, and keep aside for 5 minutes.",
      "Heat 2 tbsp oil in a pan. Add peanuts and fry until light brown.",
      "Add 1 chopped onion and 1 green chili (chopped small). Cook 2 minutes.",
      "Add the soaked poha, 0.5 tsp turmeric, salt. Mix gently for 2 minutes.",
      "Squeeze lemon juice on top. Serve hot."
    ]
  },
  {
    id: "bread_omelette", name: "Bread Omelette", meal: "breakfast", time: 15,
    servesBase: 2, diet: ["none"],
    ingredients: [
      { id: "eggs", qty: 4, unit: "pieces" },
      { id: "bread", qty: 4, unit: "slices" },
      { id: "onion", qty: 1, unit: "piece" },
      { id: "green_chili", qty: 1, unit: "piece" },
      { id: "salt", qty: 0.5, unit: "tsp" },
      { id: "oil", qty: 1, unit: "tbsp" }
    ],
    steps: [
      "Crack 4 eggs into a bowl. Add chopped onion, green chili, salt. Beat with a fork.",
      "Heat 1 tbsp oil in a flat pan on medium heat.",
      "Pour egg mix into pan. Let it cook 2 minutes until bottom is set.",
      "Flip carefully. Cook 1 more minute.",
      "Serve on toasted bread slices."
    ]
  },
  {
    id: "upma", name: "Upma (Semolina Breakfast)", meal: "breakfast", time: 20,
    servesBase: 2, diet: ["none","veg","vegan"],
    ingredients: [
      { id: "rava", qty: 1, unit: "cup" },
      { id: "onion", qty: 1, unit: "piece" },
      { id: "mustard_seeds", qty: 0.5, unit: "tsp" },
      { id: "green_chili", qty: 1, unit: "piece" },
      { id: "oil", qty: 2, unit: "tbsp" },
      { id: "salt", qty: 0.5, unit: "tsp" },
      { id: "water", qty: 2.5, unit: "cups" }
    ],
    steps: [
      "Dry roast 1 cup rava in a pan on low heat for 3 minutes. Keep aside.",
      "In the same pan, heat 2 tbsp oil. Add mustard seeds — wait for them to pop.",
      "Add chopped onion and green chili. Cook 2 minutes until onion is soft.",
      "Add 2.5 cups water + salt. When it boils, slowly add roasted rava while stirring.",
      "Stir well for 2 minutes. Cover and cook on low for 3 minutes. Serve hot."
    ]
  },
  {
    id: "paratha_curd", name: "Aloo Paratha + Curd", meal: "breakfast", time: 30,
    servesBase: 2, diet: ["none","veg"],
    ingredients: [
      { id: "wheat_flour", qty: 1.5, unit: "cups" },
      { id: "potato", qty: 2, unit: "pieces" },
      { id: "green_chili", qty: 1, unit: "piece" },
      { id: "salt", qty: 0.5, unit: "tsp" },
      { id: "oil", qty: 3, unit: "tbsp" },
      { id: "curd", qty: 1, unit: "cup" }
    ],
    steps: [
      "Boil 2 potatoes until soft (15 min). Peel and mash them. Add chopped chili + salt.",
      "Make dough: mix 1.5 cups flour + water + pinch of salt. Knead 3 minutes.",
      "Take a ball of dough, roll flat. Put 2 spoons potato mix in center, fold and roll again.",
      "Cook on a hot flat pan with 1 tbsp oil on each side until golden brown spots appear.",
      "Serve with 1 cup curd on the side."
    ]
  },
  // ===== LUNCH =====
  {
    id: "dal_rice", name: "Dal + Rice", meal: "lunch", time: 30,
    servesBase: 2, diet: ["none","veg","vegan","jain","no-onion-garlic"],
    ingredients: [
      { id: "toor_dal", qty: 1, unit: "cup" },
      { id: "rice", qty: 1.5, unit: "cups" },
      { id: "tomato", qty: 1, unit: "piece" },
      { id: "turmeric", qty: 0.5, unit: "tsp" },
      { id: "cumin_seeds", qty: 0.5, unit: "tsp" },
      { id: "oil", qty: 2, unit: "tbsp" },
      { id: "salt", qty: 1, unit: "tsp" },
      { id: "water", qty: 5, unit: "cups" }
    ],
    steps: [
      "Wash 1 cup dal + 1.5 cups rice separately. Soak rice for 10 minutes.",
      "Pressure cook dal with 2.5 cups water + 0.5 tsp turmeric for 3 whistles (10 min).",
      "Cook rice: boil 2.5 cups water, add rice, cook on low 12 minutes. Keep covered.",
      "Tadka: heat 2 tbsp oil, add cumin seeds (wait for crackle), add chopped tomato + salt. Cook 3 min.",
      "Mix tadka into cooked dal. Serve dal over rice."
    ]
  },
  {
    id: "rajma_rice", name: "Rajma Chawal (Kidney Beans + Rice)", meal: "lunch", time: 45,
    servesBase: 2, diet: ["none","veg","vegan"],
    ingredients: [
      { id: "rajma", qty: 1, unit: "cup" },
      { id: "rice", qty: 1.5, unit: "cups" },
      { id: "onion", qty: 1, unit: "piece" },
      { id: "tomato", qty: 2, unit: "pieces" },
      { id: "ginger_garlic_paste", qty: 1, unit: "tbsp" },
      { id: "red_chili_powder", qty: 0.5, unit: "tsp" },
      { id: "oil", qty: 2, unit: "tbsp" },
      { id: "salt", qty: 1, unit: "tsp" }
    ],
    steps: [
      "Soak 1 cup rajma overnight (or 6 hours). Pressure cook with 3 cups water for 5-6 whistles.",
      "Heat oil, add chopped onion. Cook 3 min. Add ginger-garlic paste, cook 1 min.",
      "Add chopped tomatoes + red chili powder + salt. Cook until tomatoes are mushy (5 min).",
      "Add cooked rajma with its water. Simmer 10 minutes on low heat.",
      "Cook rice separately. Serve rajma over rice."
    ]
  },
  {
    id: "khichdi", name: "Khichdi (Rice + Lentil One-Pot)", meal: "lunch", time: 20,
    servesBase: 2, diet: ["none","veg","vegan","jain","no-onion-garlic"],
    ingredients: [
      { id: "rice", qty: 1, unit: "cup" },
      { id: "moong_dal", qty: 0.5, unit: "cup" },
      { id: "turmeric", qty: 0.5, unit: "tsp" },
      { id: "ghee", qty: 1, unit: "tbsp" },
      { id: "cumin_seeds", qty: 0.5, unit: "tsp" },
      { id: "salt", qty: 1, unit: "tsp" },
      { id: "water", qty: 4, unit: "cups" }
    ],
    steps: [
      "Wash 1 cup rice + 0.5 cup moong dal together 2-3 times.",
      "Add to pressure cooker with 4 cups water, turmeric, salt.",
      "Pressure cook for 3 whistles (about 10 minutes).",
      "Open cooker, mash slightly with a spoon.",
      "Top with 1 tbsp ghee + roasted cumin seeds. Serve hot."
    ]
  },
  {
    id: "egg_curry_rice", name: "Egg Curry + Rice", meal: "lunch", time: 30,
    servesBase: 2, diet: ["none"],
    ingredients: [
      { id: "eggs", qty: 4, unit: "pieces" },
      { id: "rice", qty: 1.5, unit: "cups" },
      { id: "onion", qty: 1, unit: "piece" },
      { id: "tomato", qty: 2, unit: "pieces" },
      { id: "turmeric", qty: 0.5, unit: "tsp" },
      { id: "red_chili_powder", qty: 0.5, unit: "tsp" },
      { id: "oil", qty: 2, unit: "tbsp" },
      { id: "salt", qty: 1, unit: "tsp" }
    ],
    steps: [
      "Boil 4 eggs for 10 minutes. Peel them. Make 2 small cuts on each egg.",
      "Heat oil, add chopped onion. Cook 3 minutes until light brown.",
      "Add chopped tomatoes + turmeric + chili powder + salt. Cook 5 minutes until paste-like.",
      "Add 1 cup water + eggs. Cover and cook on low 8 minutes.",
      "Cook rice separately. Serve curry over rice."
    ]
  },
  // ===== DINNER =====
  {
    id: "roti_sabzi", name: "Roti + Aloo Gobi (Potato-Cauliflower)", meal: "dinner", time: 30,
    servesBase: 2, diet: ["none","veg","vegan"],
    ingredients: [
      { id: "wheat_flour", qty: 1.5, unit: "cups" },
      { id: "potato", qty: 2, unit: "pieces" },
      { id: "cauliflower", qty: 0.5, unit: "piece" },
      { id: "onion", qty: 1, unit: "piece" },
      { id: "turmeric", qty: 0.5, unit: "tsp" },
      { id: "red_chili_powder", qty: 0.5, unit: "tsp" },
      { id: "oil", qty: 3, unit: "tbsp" },
      { id: "salt", qty: 1, unit: "tsp" }
    ],
    steps: [
      "Make dough: 1.5 cups flour + water + salt. Knead 3 min. Rest 10 min.",
      "Chop potato into small cubes, break cauliflower into tiny pieces.",
      "Heat oil, add onion. Cook 2 min. Add potato + cauliflower + all spices + salt.",
      "Add 3 tbsp water, cover and cook on low 12-15 min until veggies are soft.",
      "Roll dough into flat circles, cook on hot pan 1 min each side. Serve with sabzi."
    ]
  },
  {
    id: "jeera_rice_dal_fry", name: "Jeera Rice + Dal Fry", meal: "dinner", time: 30,
    servesBase: 2, diet: ["none","veg","vegan","no-onion-garlic"],
    ingredients: [
      { id: "rice", qty: 1.5, unit: "cups" },
      { id: "toor_dal", qty: 1, unit: "cup" },
      { id: "cumin_seeds", qty: 1, unit: "tsp" },
      { id: "tomato", qty: 1, unit: "piece" },
      { id: "turmeric", qty: 0.5, unit: "tsp" },
      { id: "ghee", qty: 2, unit: "tbsp" },
      { id: "salt", qty: 1, unit: "tsp" },
      { id: "water", qty: 5, unit: "cups" }
    ],
    steps: [
      "Cook rice: heat 1 tbsp ghee, add 0.5 tsp cumin (let it crackle), add rice + 2.5 cups water. Cook 12 min.",
      "Pressure cook dal with 2.5 cups water + turmeric + salt — 3 whistles.",
      "Tadka: heat 1 tbsp ghee, add 0.5 tsp cumin, add chopped tomato. Cook 3 min.",
      "Mix tadka into dal. Mash dal slightly.",
      "Serve jeera rice with dal fry on the side."
    ]
  },
  {
    id: "maggi_veggie", name: "Loaded Veggie Maggi", meal: "dinner", time: 15,
    servesBase: 2, diet: ["none","veg"],
    ingredients: [
      { id: "maggi_noodles", qty: 2, unit: "packs" },
      { id: "carrot", qty: 1, unit: "piece" },
      { id: "peas", qty: 0.25, unit: "cup" },
      { id: "onion", qty: 0.5, unit: "piece" },
      { id: "oil", qty: 1, unit: "tbsp" },
      { id: "water", qty: 2, unit: "cups" }
    ],
    steps: [
      "Chop carrot into very small pieces. Chop onion finely.",
      "Heat 1 tbsp oil. Add onion, carrot, peas. Cook 2 minutes.",
      "Add 2 cups water. When it boils, add noodle cakes and taste-maker packets.",
      "Cook 3-4 minutes, stirring in between, until water is mostly absorbed.",
      "Serve hot in a bowl."
    ]
  },
  {
    id: "chole_roti", name: "Chole + Roti", meal: "dinner", time: 45,
    servesBase: 2, diet: ["none","veg","vegan"],
    ingredients: [
      { id: "chickpeas", qty: 1, unit: "cup" },
      { id: "wheat_flour", qty: 1.5, unit: "cups" },
      { id: "onion", qty: 1, unit: "piece" },
      { id: "tomato", qty: 2, unit: "pieces" },
      { id: "ginger_garlic_paste", qty: 1, unit: "tbsp" },
      { id: "chole_masala", qty: 1, unit: "tbsp" },
      { id: "oil", qty: 2, unit: "tbsp" },
      { id: "salt", qty: 1, unit: "tsp" }
    ],
    steps: [
      "Soak 1 cup chickpeas overnight. Pressure cook with 3 cups water — 5 whistles.",
      "Heat oil, add chopped onion. Cook 3 min. Add ginger-garlic paste, cook 1 min.",
      "Add chopped tomatoes + chole masala + salt. Cook 5 min until paste-like.",
      "Add cooked chickpeas with water. Simmer 10 min. Mash a few with spoon for thickness.",
      "Make rotis from dough (flour + water + salt). Cook on hot pan. Serve with chole."
    ]
  }
];
