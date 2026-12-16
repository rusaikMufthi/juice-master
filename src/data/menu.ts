export type MenuCategoryId =
  | "fresh-juices"
  | "milkshakes-iced"
  | "breakfast"
  | "hot-beverages"
  | "short-eats"
  | "cakes"
  | "desserts"
  | "noodles"
  | "fried-rice";

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  category: MenuCategoryId;
  description?: string;
  image: string;
  prepTime?: string;
  badge?: string;
  serving?: string;
  availability?: string;
  packType?: "one-person" | "family-pack";
  popular?: boolean;
}

export interface FeaturedCategory {
  id: MenuCategoryId;
  title: string;
  description: string;
  image: string;
  itemCountLabel: string;
  accentColor: string;
  href: string;
}

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  prepTime?: string;
  description: string;
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: "fresh-juices",
    label: "Fresh Juices",
    shortLabel: "Fresh Juices",
    description:
      "Pressed fresh to order from ripe tropical fruits and crisp garden produce.",
  },
  {
    id: "milkshakes-iced",
    label: "Milkshakes & Iced Drinks",
    shortLabel: "Milkshakes",
    description:
      "Chilled, creamy milkshakes and classic iced favourites blended cold.",
  },
  {
    id: "breakfast",
    label: "Breakfast",
    shortLabel: "Breakfast",
    prepTime: "5–10 minutes",
    description:
      "Hearty Sri Lankan morning classics and warm toasted sandwiches made fresh.",
  },
  {
    id: "hot-beverages",
    label: "Hot Beverages",
    shortLabel: "Hot Drinks",
    prepTime: "5–10 minutes",
    description:
      "Steaming Ceylon tea, zesty lime plain tea, and comforting hot coffee.",
  },
  {
    id: "short-eats",
    label: "Short Eats",
    shortLabel: "Short Eats",
    prepTime: "5–10 minutes",
    description:
      "Golden, crispy Sri Lankan savoury bites ideal for tea time or takeaway.",
  },
  {
    id: "cakes",
    label: "Cakes",
    shortLabel: "Cakes",
    description:
      "Soft, freshly baked butter cake and rich chocolate cake served by the piece.",
  },
  {
    id: "desserts",
    label: "Desserts",
    shortLabel: "Desserts",
    description:
      "Cooling tropical fruit salads and signature Falooda topped with ice cream.",
  },
  {
    id: "noodles",
    label: "Noodles Master",
    shortLabel: "Noodles",
    prepTime: "15 minutes",
    description:
      "Cheesy, delicious, satisfying wok-tossed noodles for solo cravings or family packs.",
  },
  {
    id: "fried-rice",
    label: "Fried Rice",
    shortLabel: "Fried Rice",
    description:
      "Our signature Chicken Fried Rice served hot daily from 12:00 PM – 9:30 PM.",
  },
];

export const FEATURED_CATEGORIES: FeaturedCategory[] = [
  {
    id: "fresh-juices",
    title: "Fresh Juices",
    description: "16 vibrant fruit and vegetable juices pressed fresh to order.",
    image: "/images/juice-mango.jpg",
    itemCountLabel: "16 Varieties",
    accentColor: "#16A34A",
    href: "/menu?category=fresh-juices",
  },
  {
    id: "milkshakes-iced",
    title: "Milkshakes & Iced Drinks",
    description: "Creamy mango, dates, chocolate & vanilla shakes plus iced brews.",
    image: "/images/menu/chocolate-milkshake.jpg",
    itemCountLabel: "6 Varieties",
    accentColor: "#FF8C24",
    href: "/menu?category=milkshakes-iced",
  },
  {
    id: "breakfast",
    title: "Breakfast",
    description: "Pol Rotti & Sambal, Suruttappam pancakes & hot sandwiches.",
    image: "/images/menu/pol-rotti-sambal.jpg",
    itemCountLabel: "5–10 min prep",
    accentColor: "#FFD600",
    href: "/menu?category=breakfast",
  },
  {
    id: "hot-beverages",
    title: "Hot Beverages",
    description: "Rich Milk Tea, Plain Tea, Lime Plain Tea, Black Coffee & Nescafe.",
    image: "/images/menu/black-coffee.jpg",
    itemCountLabel: "5 Varieties",
    accentColor: "#D41450",
    href: "/menu?category=hot-beverages",
  },
  {
    id: "short-eats",
    title: "Short Eats",
    description: "Crispy Samosa, Pettis & Cutlets prepared fresh in 5–10 minutes.",
    image: "/images/menu/cutlet.jpg",
    itemCountLabel: "Rs. 120/- each",
    accentColor: "#FF8C24",
    href: "/menu?category=short-eats",
  },
  {
    id: "desserts",
    title: "Desserts",
    description: "Fresh Fruit Salad, Ice Cream pairings & classic Rose Falooda.",
    image: "/images/dessert-falooda.jpg",
    itemCountLabel: "3 Favourites",
    accentColor: "#D41450",
    href: "/menu?category=desserts",
  },
  {
    id: "noodles",
    title: "Noodles",
    description: "Signature Cheese Noodles in single portions and 4-person Family Packs.",
    image: "/images/menu/chicken-cheese-noodles.jpg",
    itemCountLabel: "One & Family",
    accentColor: "#FFD600",
    href: "/menu?category=noodles",
  },
  {
    id: "fried-rice",
    title: "Fried Rice",
    description: "Savoury Chicken Fried Rice served fresh 12:00 PM – 9:30 PM.",
    image: "/images/menu/chicken-fried-rice-menu.jpg",
    itemCountLabel: "Rs. 450/- only",
    accentColor: "#16A34A",
    href: "/menu?category=fried-rice",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // A. BREAKFAST
  {
    id: "bf-omlet-sandwich",
    name: "Omlet bread Sandwich",
    price: "Rs. 150/-",
    numericPrice: 150,
    category: "breakfast",
    prepTime: "5–10 minutes",
    description: "Fluffy spiced omelette tucked in fresh bread.",
    image: "/images/menu/omelette-bread-sandwich.jpg",
  },
  {
    id: "bf-tuna-sandwich",
    name: "Tuna bread Sandwich",
    price: "Rs. 200/-",
    numericPrice: 200,
    category: "breakfast",
    prepTime: "5–10 minutes",
    description: "Seasoned tuna filling served in soft bread slices.",
    image: "/images/menu/tuna-bread-sandwich.jpg",
  },
  {
    id: "bf-pol-rotti",
    name: "3 Pol Rotti and Sambal",
    price: "Rs. 200/-",
    numericPrice: 200,
    category: "breakfast",
    prepTime: "5–10 minutes",
    description: "Three warm coconut rottis paired with spicy Sri Lankan sambal.",
    image: "/images/menu/pol-rotti-sambal.jpg",
    popular: true,
    badge: "Local Favourite",
  },
  {
    id: "bf-pancake",
    name: "Pan Cake (Suruttappam)",
    price: "Rs. 100/-",
    numericPrice: 100,
    category: "breakfast",
    prepTime: "5–10 minutes",
    description: "Traditional rolled sweet coconut pancake.",
    image: "/images/menu/pancake-suruttappam.jpg",
  },

  // B. HOT BEVERAGES
  {
    id: "hb-milk-tea",
    name: "Milk Tea",
    price: "Rs. 150/-",
    numericPrice: 150,
    category: "hot-beverages",
    prepTime: "5–10 minutes",
    description: "Rich, frothy Sri Lankan milk tea brewed hot.",
    image: "/images/menu/milk-tea.jpg",
    popular: true,
  },
  {
    id: "hb-plain-tea",
    name: "Plain Tea",
    price: "Rs. 80/-",
    numericPrice: 80,
    category: "hot-beverages",
    prepTime: "5–10 minutes",
    description: "Classic aromatic Ceylon plain black tea.",
    image: "/images/menu/plain-tea.jpg",
  },
  {
    id: "hb-lime-plain-tea",
    name: "Lime Plain Tea",
    price: "Rs. 100/-",
    numericPrice: 100,
    category: "hot-beverages",
    prepTime: "5–10 minutes",
    description: "Warm Ceylon plain tea finished with a zesty squeeze of fresh lime.",
    image: "/images/menu/lime-plain-tea.jpg",
  },
  {
    id: "hb-black-coffee",
    name: "Black Coffee",
    price: "Rs. 150/-",
    numericPrice: 150,
    category: "hot-beverages",
    prepTime: "5–10 minutes",
    description: "Bold, freshly brewed hot black coffee.",
    image: "/images/menu/black-coffee.jpg",
  },
  {
    id: "hb-nescafe",
    name: "Nescafe",
    price: "Rs. 200/-",
    numericPrice: 200,
    category: "hot-beverages",
    prepTime: "5–10 minutes",
    description: "Smooth, creamy hot Nescafe mug.",
    image: "/images/menu/nescafe.jpg",
  },

  // C. SHORT EATS
  {
    id: "se-samosa",
    name: "Samosa",
    price: "Rs. 120/-",
    numericPrice: 120,
    category: "short-eats",
    prepTime: "5–10 minutes",
    description: "Crisp golden triangular pastry with savoury spiced filling.",
    image: "/images/menu/samosa.jpg",
  },
  {
    id: "se-pettis",
    name: "Pettis",
    price: "Rs. 120/-",
    numericPrice: 120,
    category: "short-eats",
    prepTime: "5–10 minutes",
    description: "Flaky, golden-fried Sri Lankan half-moon pastry.",
    image: "/images/menu/patties.jpg",
  },
  {
    id: "se-cutlet",
    name: "Cutlet",
    price: "Rs. 120/-",
    numericPrice: 120,
    category: "short-eats",
    prepTime: "5–10 minutes",
    description: "Crispy breaded Sri Lankan spiced cutlet.",
    image: "/images/menu/cutlet.jpg",
  },

  // D. CAKES
  {
    id: "ck-butter",
    name: "Butter Cake",
    price: "Rs. 100/- per piece",
    numericPrice: 100,
    category: "cakes",
    description: "Soft, golden classic butter cake served by the piece.",
    image: "/images/menu/butter-cake.jpg",
  },
  {
    id: "ck-chocolate",
    name: "Chocolate Cake",
    price: "Rs. 150/- per piece",
    numericPrice: 150,
    category: "cakes",
    description: "Rich chocolate sponge cake served by the piece.",
    image: "/images/menu/chocolate-cake.jpg",
  },

  // E. FRESH JUICES (16)
  {
    id: "fj-mango",
    name: "Mango",
    price: "Rs. 400/-",
    numericPrice: 400,
    category: "fresh-juices",
    description: "Sweet, velvety fresh mango juice pressed from ripe tropical mangoes.",
    image: "/images/juice-mango.jpg",
    popular: true,
    badge: "Best Seller",
  },
  {
    id: "fj-lemon",
    name: "Lemon",
    price: "Rs. 350/-",
    numericPrice: 350,
    category: "fresh-juices",
    description: "Crisp, tangy fresh lemon juice served ice-cold.",
    image: "/images/menu/lemon-juice.jpg",
  },
  {
    id: "fj-orange",
    name: "Orange",
    price: "Rs. 400/-",
    numericPrice: 400,
    category: "fresh-juices",
    description: "Bright, freshly squeezed sweet orange juice.",
    image: "/images/menu/orange-juice.jpg",
    popular: true,
  },
  {
    id: "fj-apple",
    name: "Apple",
    price: "Rs. 450/-",
    numericPrice: 450,
    category: "fresh-juices",
    description: "Refreshing, crisp pressed apple juice.",
    image: "/images/menu/apple-juice.jpg",
  },
  {
    id: "fj-avocado",
    name: "Avocado",
    price: "Rs. 400/-",
    numericPrice: 400,
    category: "fresh-juices",
    description: "Rich, creamy fresh avocado blend.",
    image: "/images/menu/avocado-juice.jpg",
    popular: true,
    badge: "Creamy Classic",
  },
  {
    id: "fj-papaya",
    name: "Papaya",
    price: "Rs. 350/-",
    numericPrice: 350,
    category: "fresh-juices",
    description: "Smooth, naturally sweet tropical papaya juice.",
    image: "/images/menu/papaya-juice.jpg",
  },
  {
    id: "fj-pineapple",
    name: "Pineapple",
    price: "Rs. 400/-",
    numericPrice: 400,
    category: "fresh-juices",
    description: "Zesty, sunlit golden pineapple juice.",
    image: "/images/menu/pineapple-juice.jpg",
  },
  {
    id: "fj-passion",
    name: "Passion",
    price: "Rs. 350/-",
    numericPrice: 350,
    category: "fresh-juices",
    description: "Tangy, fragrant Sri Lankan passion fruit cooler.",
    image: "/images/juice-passion.jpg",
  },
  {
    id: "fj-watermelon",
    name: "Watermelon",
    price: "Rs. 350/-",
    numericPrice: 350,
    category: "fresh-juices",
    description: "Cool, hydrating ruby-red watermelon juice.",
    image: "/images/menu/watermelon-juice.jpg",
    popular: true,
  },
  {
    id: "fj-pomegranate",
    name: "Pomegranate",
    price: "Rs. 650/-",
    numericPrice: 650,
    category: "fresh-juices",
    description: "Bold, ruby-red freshly pressed pomegranate juice.",
    image: "/images/menu/pomegranate-juice.jpg",
    badge: "Premium Pick",
  },
  {
    id: "fj-grapes",
    name: "Grapes",
    price: "Rs. 500/-",
    numericPrice: 500,
    category: "fresh-juices",
    description: "Sweet, rich freshly blended grape juice.",
    image: "/images/juice-grapes.jpg",
  },
  {
    id: "fj-carrot",
    name: "Carrot",
    price: "Rs. 400/-",
    numericPrice: 400,
    category: "fresh-juices",
    description: "Vibrant, crisp freshly pressed carrot juice.",
    image: "/images/juice-carrot.jpg",
  },
  {
    id: "fj-beetroot",
    name: "Beetroot",
    price: "Rs. 400/-",
    numericPrice: 400,
    category: "fresh-juices",
    description: "Earthy, jewel-toned fresh beetroot juice.",
    image: "/images/juice-beetroot.jpg",
  },
  {
    id: "fj-cucumber",
    name: "Cucumber",
    price: "Rs. 350/-",
    numericPrice: 350,
    category: "fresh-juices",
    description: "Ultra-cooling, crisp green cucumber refreshment.",
    image: "/images/menu/cucumber-juice.jpg",
  },
  {
    id: "fj-mixed-fruit",
    name: "Mixed Fruit",
    price: "Rs. 500/-",
    numericPrice: 500,
    category: "fresh-juices",
    description: "Signature tropical blend of seasonal fresh fruits.",
    image: "/images/juice-mixed.jpg",
    badge: "House Blend",
  },
  {
    id: "fj-wood-apple",
    name: "Wood Apple",
    price: "Rs. 400/-",
    numericPrice: 400,
    category: "fresh-juices",
    description: "Authentic Sri Lankan Wood Apple (Divul) juice with rich sweet-tangy depth.",
    image: "/images/menu/wood-apple-juice.jpg",
    badge: "Sri Lankan Classic",
  },

  // F. ICED DRINKS & MILKSHAKES (6)
  {
    id: "mk-iced-milo",
    name: "Iced Milo",
    price: "Rs. 500/-",
    numericPrice: 500,
    category: "milkshakes-iced",
    description: "Chilled chocolate-malt Milo poured over ice.",
    image: "/images/iced-milo.jpg",
  },
  {
    id: "mk-iced-coffee",
    name: "Iced Coffee",
    price: "Rs. 500/-",
    numericPrice: 500,
    category: "milkshakes-iced",
    description: "Creamy chilled Colombo-style iced coffee.",
    image: "/images/iced-coffee.jpg",
    popular: true,
  },
  {
    id: "mk-vanilla",
    name: "Vanilla Milkshake",
    price: "Rs. 500/-",
    numericPrice: 500,
    category: "milkshakes-iced",
    description: "Classic velvety vanilla bean milkshake.",
    image: "/images/menu/vanilla-milkshake.jpg",
  },
  {
    id: "mk-chocolate",
    name: "Chocolate Milkshake",
    price: "Rs. 500/-",
    numericPrice: 500,
    category: "milkshakes-iced",
    description: "Thick, indulgent chocolate milkshake.",
    image: "/images/menu/chocolate-milkshake.jpg",
    popular: true,
  },
  {
    id: "mk-mango",
    name: "Mango Milkshake",
    price: "Rs. 600/-",
    numericPrice: 600,
    category: "milkshakes-iced",
    description: "Creamy fresh mango milkshake blended smooth.",
    image: "/images/menu/mango-milkshake.jpg",
  },
  {
    id: "mk-dates",
    name: "Dates Milkshake",
    price: "Rs. 600/-",
    numericPrice: 600,
    category: "milkshakes-iced",
    description: "Naturally sweet, rich caramel-toned dates milkshake.",
    image: "/images/milkshake-dates.jpg",
  },

  // G. DESSERTS (3)
  {
    id: "ds-fruit-salad",
    name: "Fruit Salad",
    price: "Rs. 450/-",
    numericPrice: 450,
    category: "desserts",
    description: "Chilled medley of freshly diced tropical fruits.",
    image: "/images/menu/fruit-salad.jpg",
  },
  {
    id: "ds-fruit-salad-ice-cream",
    name: "Fruit Salad with Ice Cream",
    price: "Rs. 550/-",
    numericPrice: 550,
    category: "desserts",
    description: "Fresh tropical fruit salad crowned with creamy ice cream.",
    image: "/images/dessert-fruit-salad.jpg",
  },
  {
    id: "ds-falooda",
    name: "Falooda with Ice Cream",
    price: "Rs. 500/-",
    numericPrice: 500,
    category: "desserts",
    description: "Chilled rose-milk Falooda layered with jelly, basil seeds, and ice cream.",
    image: "/images/dessert-falooda.jpg",
    popular: true,
    badge: "Signature Treat",
  },

  // H. NOODLES MASTER (8)
  {
    id: "nm-one-veg",
    name: "Cheese Noodles (Plain or Veg)",
    price: "Rs. 390/-",
    numericPrice: 390,
    category: "noodles",
    prepTime: "15 minutes",
    serving: "One Person",
    packType: "one-person",
    description: "Cheesy wok-tossed noodles in plain or vegetable style.",
    image: "/images/menu/plain-veg-cheese-noodles.jpg",
  },
  {
    id: "nm-one-tuna",
    name: "Cheese Noodles - Tuna",
    price: "Rs. 490/-",
    numericPrice: 490,
    category: "noodles",
    prepTime: "15 minutes",
    serving: "One Person",
    packType: "one-person",
    description: "Cheesy noodles loaded with savoury seasoned tuna.",
    image: "/images/menu/tuna-cheese-noodles.jpg",
  },
  {
    id: "nm-one-chicken",
    name: "Cheese Noodles - Chicken",
    price: "Rs. 490/-",
    numericPrice: 490,
    category: "noodles",
    prepTime: "15 minutes",
    serving: "One Person",
    packType: "one-person",
    description: "Rich melted cheese noodles tossed with tender chicken.",
    image: "/images/menu/chicken-cheese-noodles.jpg",
    popular: true,
    badge: "Most Popular",
  },
  {
    id: "nm-one-sausages",
    name: "Cheese Noodles - Sausages",
    price: "Rs. 490/-",
    numericPrice: 490,
    category: "noodles",
    prepTime: "15 minutes",
    serving: "One Person",
    packType: "one-person",
    description: "Comforting cheesy noodles topped with sliced sausages.",
    image: "/images/menu/sausage-cheese-noodles.jpg",
  },
  {
    id: "nm-fam-veg",
    name: "Cheese Noodles (Plain or Veg)",
    price: "Rs. 1,290/-",
    numericPrice: 1290,
    category: "noodles",
    prepTime: "15 minutes",
    serving: "Family Pack – 4 Persons",
    packType: "family-pack",
    badge: "Family Pack · 4 Persons",
    description: "Generous 4-person sharing portion of cheesy plain or veg noodles.",
    image: "/images/menu/plain-veg-cheese-noodles-family-pack.jpg",
  },
  {
    id: "nm-fam-tuna",
    name: "Cheese Noodles - Tuna",
    price: "Rs. 1,490/-",
    numericPrice: 1490,
    category: "noodles",
    prepTime: "15 minutes",
    serving: "Family Pack – 4 Persons",
    packType: "family-pack",
    badge: "Family Pack · 4 Persons",
    description: "4-person sharing platter of cheesy tuna noodles.",
    image: "/images/menu/tuna-cheese-noodles-family-pack.jpg",
  },
  {
    id: "nm-fam-chicken",
    name: "Cheese Noodles - Chicken",
    price: "Rs. 1,490/-",
    numericPrice: 1490,
    category: "noodles",
    prepTime: "15 minutes",
    serving: "Family Pack – 4 Persons",
    packType: "family-pack",
    badge: "Family Pack · 4 Persons",
    description: "4-person family feast of cheesy chicken noodles.",
    image: "/images/menu/chicken-cheese-noodles-family-pack.jpg",
  },
  {
    id: "nm-fam-sausages",
    name: "Cheese Noodles - Sausages",
    price: "Rs. 1,490/-",
    numericPrice: 1490,
    category: "noodles",
    prepTime: "15 minutes",
    serving: "Family Pack – 4 Persons",
    packType: "family-pack",
    badge: "Family Pack · 4 Persons",
    description: "4-person family pack of cheesy sausage noodles.",
    image: "/images/menu/sausage-cheese-noodles-family-pack.jpg",
  },

  // I. CHICKEN FRIED RICE SPECIAL
  {
    id: "fr-chicken",
    name: "Chicken Fried Rice",
    price: "Rs. 450/- only",
    numericPrice: 450,
    category: "fried-rice",
    serving: "1 Person",
    availability: "12:00 PM – 9:30 PM ONLY",
    badge: "12:00 PM – 9:30 PM ONLY",
    description: "Aromatic golden Chicken Fried Rice served hot for 1 person.",
    image: "/images/menu/chicken-fried-rice-menu.jpg",
    popular: true,
  },
];

export const POPULAR_ITEMS: MenuItem[] = [
  MENU_ITEMS.find((i) => i.id === "fj-mango")!,
  MENU_ITEMS.find((i) => i.id === "nm-one-chicken")!,
  MENU_ITEMS.find((i) => i.id === "fr-chicken")!,
  MENU_ITEMS.find((i) => i.id === "ds-falooda")!,
  MENU_ITEMS.find((i) => i.id === "fj-avocado")!,
  MENU_ITEMS.find((i) => i.id === "mk-iced-coffee")!,
  MENU_ITEMS.find((i) => i.id === "bf-pol-rotti")!,
  MENU_ITEMS.find((i) => i.id === "fj-watermelon")!,
];
