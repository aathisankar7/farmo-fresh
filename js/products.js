// ====================================================
// FARMOFRESH — PRODUCT DATA
// ====================================================

const PRODUCTS = [
  //  FRUITS 
  {
    id: "F001", name: "Alphonso Mangoes", category: "fruits", categoryLabel: "Fruits",
    price: 299, originalPrice: 380, unit: "per dozen",
    image: "assets/images/prod_mangoes.png",
    badge: " Season Special", badgeType: "orange",
    description: "Premium Devgad Alphonso mangoes, sourced directly from Konkan farms. Naturally ripened, intensely sweet.",
    freshness: "Harvested this morning · Ships in 2 hrs",
    inStock: true, featured: true, rating: 4.9, reviews: 128
  },
  {
    id: "F002", name: "Dragon Fruit", category: "fruits", categoryLabel: "Fruits",
    price: 149, originalPrice: 199, unit: "per piece",
    image: "assets/images/prod_dragonfruit.png",
    badge: " Exotic", badgeType: "green",
    description: "Vibrant red dragon fruit, rich in antioxidants and vitamin C. Farm-fresh from Tamil Nadu.",
    freshness: "Harvested yesterday · Cold stored",
    inStock: true, featured: true, rating: 4.7, reviews: 65
  },
  {
    id: "F003", name: "Papaya (Ripe)", category: "fruits", categoryLabel: "Fruits",
    price: 79, originalPrice: null, unit: "per kg",
    image: "assets/images/prod_papaya.png",
    badge: " Farm Direct", badgeType: "green",
    description: "Naturally sweet and golden papaya. Excellent for digestion, sourced from local Telangana farms.",
    freshness: "Same-day harvest · Delivered fresh",
    inStock: true, featured: false, rating: 4.6, reviews: 44
  },
  {
    id: "F004", name: "Watermelon", category: "fruits", categoryLabel: "Fruits",
    price: 59, originalPrice: 79, unit: "per kg",
    image: "assets/images/prod_watermelon.png",
    badge: " Hydrating", badgeType: "green",
    description: "Cool, crisp and naturally sweet watermelons. Perfect for summer, direct from Hyderabad belt farms.",
    freshness: "Sourced daily · Weight guaranteed",
    inStock: true, featured: true, rating: 4.8, reviews: 92
  },

  //  VEGETABLES 
  {
    id: "V001", name: "Tomatoes (Desi)", category: "vegetables", categoryLabel: "Vegetables",
    price: 45, originalPrice: 60, unit: "per kg",
    image: "assets/images/prod_tomatoes.png",
    badge: " Best Seller", badgeType: "orange",
    description: "Plump, juicy desi tomatoes with intense flavour. No artificial ripening. Straight from the farm.",
    freshness: "Morning harvest · Delivered by noon",
    inStock: true, featured: true, rating: 4.9, reviews: 214
  },
  {
    id: "V002", name: "Spinach Bunch", category: "vegetables", categoryLabel: "Vegetables",
    price: 29, originalPrice: null, unit: "per bunch",
    image: "assets/images/prod_spinach.png",
    badge: " Super Green", badgeType: "green",
    description: "Crisp, iron-rich palak spinach bunches. Washed, sorted, and packed chilled for maximum freshness.",
    freshness: "Hand-picked at dawn · Packed same day",
    inStock: true, featured: false, rating: 4.7, reviews: 88
  },
  {
    id: "V003", name: "Ladies Finger (Okra)", category: "vegetables", categoryLabel: "Vegetables",
    price: 55, originalPrice: 70, unit: "per kg",
    image: "assets/images/prod_okra.png",
    badge: " Farm Fresh", badgeType: "green",
    description: "Tender, non-stringy bhindi sourced fresh daily. Perfect texture for fry, curry or sambar.",
    freshness: "Tender grade · Sourced this morning",
    inStock: true, featured: true, rating: 4.6, reviews: 56
  },
  {
    id: "V004", name: "Carrot Bundle", category: "vegetables", categoryLabel: "Vegetables",
    price: 49, originalPrice: 65, unit: "per kg",
    image: "assets/images/cat-veggies.jpg",
    badge: " Beta Carotene", badgeType: "orange",
    description: "Sweet, crunchy orange carrots — great raw, juiced or cooked. Selected from premium farm lots.",
    freshness: "Cold-chain maintained · Farm to door",
    inStock: true, featured: false, rating: 4.5, reviews: 47
  },

  //  GREENS 
  {
    id: "G001", name: "Coriander Bunch", category: "greens", categoryLabel: "Fresh Greens",
    price: 15, originalPrice: null, unit: "per bunch",
    image: "assets/images/cat-veggies.jpg",
    badge: " Aromatic", badgeType: "green",
    description: "Fragrant, vibrant green coriander. Adds life to any dish. Freshness maintained from farm to pack.",
    freshness: "Early morning harvest · Same-day delivery",
    inStock: true, featured: false, rating: 4.8, reviews: 156
  },
  {
    id: "G002", name: "Curry Leaves (Fresh)", category: "greens", categoryLabel: "Fresh Greens",
    price: 20, originalPrice: null, unit: "per bunch",
    image: "assets/images/cat-veggies.jpg",
    badge: " Pure Aroma", badgeType: "green",
    description: "Fragrant curry leaves from garden-fresh plants. Unmatched flavour in tempering and gravies.",
    freshness: "Plucked daily · No wilting guarantee",
    inStock: true, featured: false, rating: 4.9, reviews: 203
  },
  {
    id: "G003", name: "Fenugreek (Methi)", category: "greens", categoryLabel: "Fresh Greens",
    price: 25, originalPrice: null, unit: "per bunch",
    image: "assets/images/cat-veggies.jpg",
    badge: " Medicinal", badgeType: "green",
    description: "Tender green methi leaves — classic for paratha, dal or sabzi. Rich in fibre and iron.",
    freshness: "Morning harvest · Packed fresh",
    inStock: true, featured: false, rating: 4.6, reviews: 72
  },

  //  TENDER COCONUT 
  {
    id: "TC001", name: "Tender Coconut (Peeled)", category: "coconut", categoryLabel: "Tender Coconut",
    price: 60, originalPrice: 80, unit: "per piece",
    image: "assets/images/cat-coconut.jpg",
    badge: " Ready to Drink", badgeType: "green",
    description: "Hygenically peeled tender coconut with natural straw. Packed fresh — full of sweet water and malai.",
    freshness: "Peeled on order · Delivered in 2 hrs",
    inStock: true, featured: true, rating: 5.0, reviews: 318
  },
  {
    id: "TC002", name: "Tender Coconut Box (6 pcs)", category: "coconut", categoryLabel: "Tender Coconut",
    price: 320, originalPrice: 420, unit: "for 6 pcs",
    image: "assets/images/cat-coconut.jpg",
    badge: " Value Pack", badgeType: "orange",
    description: "6-piece box of premium peeled tender coconuts. Best for families, small offices or events.",
    freshness: "Cold-packed · 4hr freshness seal",
    inStock: true, featured: false, rating: 4.9, reviews: 145
  },

  //  JUICES 
  {
    id: "J001", name: "Fresh Sugarcane Juice", category: "juices", categoryLabel: "Fresh Juices",
    price: 80, originalPrice: null, unit: "per 500ml",
    image: "assets/images/cat-juice.jpg",
    badge: " Made to Order", badgeType: "orange",
    description: "Cold-pressed sugarcane juice with ginger & lemon. Made fresh on order, delivered within 60 minutes.",
    freshness: "Made fresh on order · No preservatives",
    inStock: true, featured: true, rating: 4.9, reviews: 265
  },
  {
    id: "J002", name: "Mixed Fruit Juice", category: "juices", categoryLabel: "Fresh Juices",
    price: 120, originalPrice: 150, unit: "per 500ml",
    image: "assets/images/cat-juice.jpg",
    badge: " Vitamin Boost", badgeType: "green",
    description: "Freshly blended mango, papaya, and pomegranate juice. No added sugar. Delivered chilled.",
    freshness: "Blended on order · 0% preservatives",
    inStock: true, featured: false, rating: 4.8, reviews: 89
  },

  //  BOXES 
  {
    id: "B001", name: "Family Veggie Box", category: "boxes", categoryLabel: "Combo Boxes",
    price: 499, originalPrice: 650, unit: "per box",
    image: "assets/images/cat-boxes.jpg",
    badge: " Best Value", badgeType: "orange",
    description: "Curated weekly family package: spinach, tomatoes, ladies finger, carrots, greens, and coriander. Serves a family of 4.",
    freshness: "Curated daily · Sourced fresh every morning",
    inStock: true, featured: true, rating: 4.9, reviews: 412
  },
  {
    id: "B002", name: "Fruits Delight Box", category: "boxes", categoryLabel: "Combo Boxes",
    price: 599, originalPrice: 780, unit: "per box",
    image: "assets/images/cat-boxes.jpg",
    badge: " Gift Ready", badgeType: "green",
    description: "Premium fruit assortment — mangoes, dragon fruit, papaya, bananas and seasonal picks. Gift-ready packaging.",
    freshness: "Handpicked fruits · Farm to door in 24hrs",
    inStock: true, featured: false, rating: 4.8, reviews: 198
  }
];

// Product categories
const CATEGORIES = [
  { id: "all",        label: "All Products",    icon: "" },
  { id: "fruits",     label: "Fresh Fruits",    icon: "" },
  { id: "vegetables", label: "Vegetables",      icon: "" },
  { id: "greens",     label: "Fresh Greens",    icon: "" },
  { id: "coconut",    label: "Tender Coconut",  icon: "" },
  { id: "juices",     label: "Fresh Juices",    icon: "" },
  { id: "boxes",      label: "Combo Boxes",     icon: "" }
];

// Export for use in other modules
if (typeof module !== 'undefined') {
  module.exports = { PRODUCTS, CATEGORIES };
}
