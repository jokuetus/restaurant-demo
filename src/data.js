export const deliveryInfo = {
  etaMin: 25,
  etaMax: 35, // average delivery estimate, in minutes
};

export const dishes = [
  { id: 1, name: "Bruschetta", description: "Toasted bread with tomatoes, garlic and fresh basil", price: 6.5, category: "Starters", emoji: "🍞" },
  { id: 2, name: "Soup of the Day", description: "Ask your waiter for today's homemade soup", price: 5.0, category: "Starters", emoji: "🍲" },
  { id: 3, name: "Garlic Prawns", description: "Sautéed king prawns in garlic butter and white wine", price: 9.5, category: "Starters", emoji: "🦐" },
  { id: 4, name: "Caesar Salad", description: "Romaine lettuce, parmesan, croutons and Caesar dressing", price: 7.0, category: "Starters", emoji: "🥗" },
  { id: 5, name: "Classic Burger", description: "Beef patty, cheddar, lettuce, tomato and pickles", price: 14.0, category: "Mains", emoji: "🍔", tags: ["viande rouge", "gras", "grillé"] },
  { id: 6, name: "Grilled Salmon", description: "Atlantic salmon with lemon butter sauce and seasonal vegetables", price: 18.5, category: "Mains", emoji: "🐟", tags: ["poisson", "grillé"] },
  { id: 7, name: "Margherita Pizza", description: "San Marzano tomato sauce, fresh mozzarella and basil", price: 13.0, category: "Mains", emoji: "🍕", tags: ["végétarien", "gras"] },
  { id: 8, name: "Mushroom Risotto", description: "Arborio rice with wild mushrooms, white wine and parmesan", price: 15.0, category: "Mains", emoji: "🍚", tags: ["végétarien"] },
  { id: 9, name: "Chicken Tikka Masala", description: "Tender chicken in a rich tomato and cream sauce with rice", price: 16.0, category: "Mains", emoji: "🍛", tags: ["volaille", "épicé"] },
  { id: 10, name: "Chocolate Lava Cake", description: "Warm chocolate cake with a molten centre and vanilla ice cream", price: 7.5, category: "Desserts", emoji: "🍫" },
  { id: 11, name: "Crème Brûlée", description: "Classic French vanilla custard with a caramelised sugar crust", price: 6.5, category: "Desserts", emoji: "🍮" },
  { id: 12, name: "Tiramisu", description: "Italian coffee-soaked ladyfingers with mascarpone cream", price: 7.0, category: "Desserts", emoji: "☕" },
];

// ─── Accords boissons (Release 1 : boissons du menu du restaurant) ──────────
// Règles éditoriales : un tag de plat -> les tags de boisson qui lui vont.
export const pairingRules = {
  "viande rouge": ["vin rouge tannique", "bière IPA"],
  volaille: ["vin blanc sec", "bière blonde"],
  poisson: ["vin blanc sec", "eau pétillante"],
  "végétarien": ["vin blanc sec", "eau pétillante", "bière blonde"],
  gras: ["soda sucré", "bière blonde", "bière IPA"],
  "grillé": ["bière IPA", "vin rouge tannique"],
  "épicé": ["bière blonde", "soda sucré"],
};

// L'ordre du tableau = l'ordre du menu. inStock: false => jamais affichée.
export const drinks = [
  { id: 101, name: "Guigal Côtes-du-Rhône rouge", description: "Vin rouge, 75 cl", price: 21.0, category: "Drinks", emoji: "🍷", alcohol: true, partner: "Nicolas", inStock: true, tags: ["vin rouge tannique"] },
  { id: 102, name: "Louis Latour Chardonnay Ardèche", description: "Vin blanc, 75 cl", price: 19.0, category: "Drinks", emoji: "🥂", alcohol: true, partner: "Nicolas", inStock: true, tags: ["vin blanc sec"] },
  { id: 103, name: "Leffe Blonde", description: "Bière, 33 cl", price: 4.5, category: "Drinks", emoji: "🍺", alcohol: true, partner: "Carrefour", inStock: true, tags: ["bière blonde"] },
  { id: 104, name: "BrewDog Punk IPA", description: "Bière IPA, 33 cl", price: 5.5, category: "Drinks", emoji: "🍻", alcohol: true, partner: "Carrefour", inStock: true, tags: ["bière IPA"] },
  { id: 105, name: "Coca-Cola", description: "33 cl", price: 3.0, category: "Drinks", emoji: "🥤", alcohol: false, partner: "Franprix", inStock: true, tags: ["soda sucré"] },
  { id: 106, name: "Badoit", description: "Eau pétillante, 50 cl", price: 2.5, category: "Drinks", emoji: "💧", alcohol: false, partner: "Monoprix", inStock: true, tags: ["eau pétillante"] },
  { id: 107, name: "Lorina Limonade", description: "Rupture de stock (démo)", price: 3.5, category: "Drinks", emoji: "🍋", alcohol: false, partner: "Carrefour", inStock: false, tags: ["soda sucré"] },
];
