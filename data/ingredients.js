// QuickBite — Ingredient Registry, Prices (₹ avg Indian metro), Substitutions
export const ingredients = {
  // === GRAINS & LENTILS ===
  poha:        { name: "Poha (Flattened Rice)", category: "grains", price: 15, unit: "cup", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  rice:        { name: "Rice", category: "grains", price: 10, unit: "cup", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  toor_dal:    { name: "Toor Dal (Yellow Lentils)", category: "grains", price: 18, unit: "cup", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  moong_dal:   { name: "Moong Dal (Green Gram)", category: "grains", price: 16, unit: "cup", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  rajma:       { name: "Rajma (Kidney Beans)", category: "grains", price: 22, unit: "cup", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  chickpeas:   { name: "Chickpeas (Chole)", category: "grains", price: 20, unit: "cup", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  wheat_flour: { name: "Wheat Flour (Atta)", category: "grains", price: 8, unit: "cup", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  rava:        { name: "Rava (Semolina)", category: "grains", price: 10, unit: "cup", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  bread:       { name: "Bread", category: "grains", price: 10, unit: "slice", dietSafe: ["none","veg"], expensive: false },
  maggi_noodles:{ name: "Maggi Noodles", category: "grains", price: 14, unit: "pack", dietSafe: ["none","veg"], expensive: false },

  // === VEGETABLES ===
  onion:       { name: "Onion", category: "vegetables", price: 5, unit: "piece", dietSafe: ["none","veg","vegan"], expensive: false },
  tomato:      { name: "Tomato", category: "vegetables", price: 5, unit: "piece", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  potato:      { name: "Potato", category: "vegetables", price: 5, unit: "piece", dietSafe: ["none","veg","vegan","no-onion-garlic"], expensive: false },
  cauliflower: { name: "Cauliflower", category: "vegetables", price: 20, unit: "piece", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  green_chili: { name: "Green Chili", category: "vegetables", price: 2, unit: "piece", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  carrot:      { name: "Carrot", category: "vegetables", price: 5, unit: "piece", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  peas:        { name: "Green Peas", category: "vegetables", price: 12, unit: "cup", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  lemon:       { name: "Lemon", category: "vegetables", price: 5, unit: "piece", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },

  // === DAIRY & EGGS ===
  eggs:        { name: "Eggs", category: "dairy", price: 7, unit: "piece", dietSafe: ["none"], expensive: false },
  curd:        { name: "Curd (Yogurt)", category: "dairy", price: 15, unit: "cup", dietSafe: ["none","veg"], expensive: false },
  ghee:        { name: "Ghee", category: "dairy", price: 20, unit: "tbsp", dietSafe: ["none","veg","jain","no-onion-garlic"], expensive: true },
  paneer:      { name: "Paneer", category: "dairy", price: 60, unit: "cup", dietSafe: ["none","veg"], expensive: true },

  // === SPICES & PASTES ===
  turmeric:    { name: "Turmeric Powder", category: "spices", price: 2, unit: "tsp", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  red_chili_powder: { name: "Red Chili Powder", category: "spices", price: 2, unit: "tsp", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  cumin_seeds: { name: "Cumin Seeds (Jeera)", category: "spices", price: 3, unit: "tsp", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  mustard_seeds:{ name: "Mustard Seeds", category: "spices", price: 2, unit: "tsp", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  ginger_garlic_paste: { name: "Ginger-Garlic Paste", category: "spices", price: 5, unit: "tbsp", dietSafe: ["none","veg","vegan"], expensive: false },
  chole_masala: { name: "Chole Masala", category: "spices", price: 5, unit: "tbsp", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  peanuts:     { name: "Peanuts", category: "spices", price: 8, unit: "tbsp", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },
  salt:        { name: "Salt", category: "spices", price: 1, unit: "tsp", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },

  // === OILS ===
  oil:         { name: "Cooking Oil", category: "oils", price: 5, unit: "tbsp", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false },

  // === OTHER ===
  water:       { name: "Water", category: "other", price: 0, unit: "cup", dietSafe: ["none","veg","vegan","jain","no-onion-garlic"], expensive: false }
};

// Substitution Map — 2 subs per ingredient, with taste/texture notes
export const substitutions = {
  poha:        [{ id: "rava", note: "Slightly grainier texture, same quick-cook time." }, { id: "rice", note: "Use leftover rice. Different texture but filling." }],
  rice:        [{ id: "wheat_flour", note: "Make rotis instead. More effort but cheaper." }, { id: "rava", note: "Make upma instead. Different but quick." }],
  toor_dal:    [{ id: "moong_dal", note: "Cooks faster, slightly lighter taste." }, { id: "rajma", note: "Heavier, needs soaking overnight." }],
  moong_dal:   [{ id: "toor_dal", note: "Takes a bit longer to cook, richer flavour." }, { id: "chickpeas", note: "Much heavier, needs soaking." }],
  rajma:       [{ id: "chickpeas", note: "Similar cooking time, slightly nuttier taste." }, { id: "toor_dal", note: "Much quicker to cook, lighter meal." }],
  chickpeas:   [{ id: "rajma", note: "Similar heavy feel, creamier." }, { id: "moong_dal", note: "Lighter and faster. Different dish but good." }],
  wheat_flour: [{ id: "rava", note: "Make upma or sheera instead of roti." }, { id: "rice", note: "Serve curry with rice instead of roti." }],
  rava:        [{ id: "poha", note: "Quicker cooking, lighter texture." }, { id: "wheat_flour", note: "Make paratha instead. More effort." }],
  bread:       [{ id: "wheat_flour", note: "Make fresh roti — tastier but takes effort." }, { id: "rice", note: "Serve with rice instead." }],
  maggi_noodles:[{ id: "rava", note: "Make upma instead. Healthier." }, { id: "poha", note: "Make poha instead. Similar quick meal." }],
  onion:       [{ id: "tomato", note: "Less sweetness, more tang. Works in most curries." }, { id: "carrot", note: "Adds mild sweetness. Grate it fine." }],
  tomato:      [{ id: "lemon", note: "Add for sourness. Less body in gravy." }, { id: "curd", note: "Adds tang. Not for vegan dishes." }],
  potato:      [{ id: "cauliflower", note: "Less starchy, cooks faster." }, { id: "peas", note: "Different texture, sweeter taste." }],
  cauliflower: [{ id: "potato", note: "More filling, starchier." }, { id: "peas", note: "Smaller, sweeter, cooks faster." }],
  green_chili: [{ id: "red_chili_powder", note: "Use 0.5 tsp instead. Less fresh heat." }, { id: "lemon", note: "No heat — just skip if you don't want spice." }],
  carrot:      [{ id: "peas", note: "Similar nutrition, sweeter." }, { id: "potato", note: "More filling, blander taste." }],
  peas:        [{ id: "carrot", note: "Chop small. Less sweet." }, { id: "potato", note: "Heavier, starchier." }],
  lemon:       [{ id: "curd", note: "Different tang. Not for vegan." }, { id: "tomato", note: "Less sharp sourness." }],
  eggs:        [{ id: "paneer", note: "Vegetarian swap. Richer but costlier." }, { id: "chickpeas", note: "Good protein. Different texture entirely." }],
  curd:        [{ id: "lemon", note: "Use for tang in cooking, not as side." }, { id: "tomato", note: "Adds sourness differently." }],
  ghee:        [{ id: "oil", note: "Less flavour but works fine. Much cheaper." }, { id: "oil", note: "Any cooking oil works as replacement." }],
  paneer:      [{ id: "eggs", note: "Cheaper protein. Not for vegetarians." }, { id: "chickpeas", note: "Vegan-friendly. Needs more spices." }],
  peanuts:     [{ id: "peas", note: "Less crunch, milder taste." }, { id: "carrot", note: "Different but adds body." }],
  ginger_garlic_paste: [{ id: "green_chili", note: "Skip paste, add extra chili for some heat." }, { id: "cumin_seeds", note: "Different flavour but adds aroma." }],
  chole_masala:[{ id: "turmeric", note: "Add turmeric + red chili + cumin. Less complex taste." }, { id: "red_chili_powder", note: "Basic but works with cumin + turmeric." }],
  mustard_seeds:[{ id: "cumin_seeds", note: "Different flavour, similar crackle technique." }, { id: "oil", note: "Just skip seeds, add a bit more oil." }]
};

// Budget-mode cheap swaps — maps expensive ID -> cheaper ID
export const budgetSwaps = {
  ghee: "oil",
  paneer: "chickpeas",
  cauliflower: "potato",
  rajma: "toor_dal",
  chickpeas: "moong_dal",
  eggs: "moong_dal",
  curd: "lemon",
  peanuts: "peas",
  maggi_noodles: "rava",
  bread: "wheat_flour"
};
