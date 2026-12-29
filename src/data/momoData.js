// Momo menu, drinks, chutneys, and customer reviews

export const MOMO_BRAND = {
  name: "MOMO MAGIC",
  tagline: "Fresh & Hot Momos",
  subtagline: "Soft, juicy, and super tasty! 🥟✨",
  city: "Mumbai",
  address: "Shop 12, Hill Road, Bandra West, Mumbai 400050",
  phone: "+91 98200 12345",
  email: "hello@momomagic.in",
  hours: "Mon - Sun: 11:30 AM – 10:30 PM",
};

export const MOMO_HERO_IMG = "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1000&q=80";
export const MOMO_CARDBACK_IMG = "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=1200&q=80";
export const MOMO_ABOUT_HERO = "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=1000&q=80";

export const FEATURED_MOMOS = [
  {
    id: 'steamed-veg',
    name: 'Classic Steamed Veg Momos',
    price: '₹40',
    pieces: '8 pcs',
    badge: 'Bestseller',
    spiciness: 'Mild 🌿',
    description: 'Soft thin dough filled with fresh cabbage, carrot, paneer, spring onions, and tasty spices. Steamed hot in bamboo baskets.',
    image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80',
    chutney: 'With Spicy Red Chutney & Tomato Dip'
  },
  {
    id: 'steamed-chicken',
    name: 'Juicy Chicken Momos',
    price: '₹55',
    pieces: '8 pcs',
    badge: "Chef's Pick",
    spiciness: 'Medium 🌶️',
    description: 'Soft and juicy chicken mixed with sweet onions, fresh ginger, garlic, and light spices. Full of flavor in every bite.',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    chutney: 'With Spicy Tomato Chutney'
  },
  {
    id: 'kothey-pan-fried',
    name: 'Crispy Bottom Kothey Momos',
    price: '₹60',
    pieces: '8 pcs',
    badge: 'Crispy Fav',
    spiciness: 'Medium 🌶️',
    description: 'Soft steamed top with a golden crispy bottom. Available in veg, paneer, or chicken filling.',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80',
    chutney: 'With Garlic Soy Chutney'
  },
  {
    id: 'jhol-momos',
    name: 'Spicy Jhol Momos',
    price: '₹65',
    pieces: '8 pcs',
    badge: 'Must Try',
    spiciness: 'Very Spicy 🔥🔥',
    description: 'Hot steamed momos served in a warm, tasty tomato and sesame soup. Perfect comfort food for Mumbai rains!',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
    chutney: 'Served in Warm Spicy Jhol Soup'
  },
  {
    id: 'kurkure-crunch',
    name: 'Crunchy Kurkure Momos',
    price: '₹60',
    pieces: '6 pcs',
    badge: 'Street Fav',
    spiciness: 'Spicy 🌶️🔥',
    description: 'Coated in crunchy crumbs, fried till golden and crispy, and topped with tasty peri-peri masala.',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=600&q=80',
    chutney: 'With Tandoori Mayo & Mint Chutney'
  },
  {
    id: 'afghani-malai',
    name: 'Creamy Malai Momos',
    price: '₹65',
    pieces: '8 pcs',
    badge: 'Rich & Creamy',
    spiciness: 'Mild & Creamy 🧀',
    description: 'Soft momos mixed in rich creamy gravy with butter, black pepper, and fresh herbs.',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
    chutney: 'With Mint Chutney & Onions'
  },
  {
    id: 'chili-garlic-tossed',
    name: 'Schezwan Chili Momos',
    price: '₹60',
    pieces: '8 pcs',
    badge: 'Hot & Spicy',
    spiciness: 'Extra Spicy 🔥🔥🔥',
    description: 'Crispy fried momos tossed in spicy Schezwan sauce with red chilies, capsicum, onions, and garlic.',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
    chutney: 'Tossed in Spicy Schezwan Gravy'
  },
  {
    id: 'choco-lava',
    name: 'Chocolate Lava Momos',
    price: '₹45',
    pieces: '4 pcs',
    badge: 'Sweet Treat',
    spiciness: 'Sweet 🍫',
    description: 'Warm steamed momos filled with melted dark chocolate, topped with sweet sugar dust.',
    image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80',
    chutney: 'With Warm Chocolate Sauce'
  }
];

export const BEVERAGES = [
  {
    name: 'Spiced Lemon Iced Tea',
    price: '₹25',
    description: 'Cool black tea with fresh mint, lemon, and light masala.'
  },
  {
    name: 'Mango Cardamom Lassi',
    price: '₹35',
    description: 'Thick sweet dahi blended with mango pulp and elaichi.'
  },
  {
    name: 'Guava Chili Cooler',
    price: '₹30',
    description: 'Sweet pink guava drink with soda, lemon, and a little chili-salt.'
  },
  {
    name: 'Hot Masala Chai',
    price: '₹20',
    description: 'Fresh milk tea boiled with ginger, elaichi, and cinnamon.'
  }
];

export const CHUTNEYS = [
  {
    name: 'Spicy Red Chili Chutney',
    spice: '🔥🔥🔥',
    notes: 'Made fresh with red chilies, roasted garlic, and sesame oil.'
  },
  {
    name: 'Tomato Sesame Chutney',
    spice: '🌶️',
    notes: 'Roasted tomatoes, toasted til (sesame), lemon juice, and fresh coriander.'
  },
  {
    name: 'Mint Garlic Dahi Dip',
    spice: '🌿',
    notes: 'Cool curd mixed with fresh pudina, coriander, cumin, and garlic.'
  }
];

export const REVIEWS = [
  {
    quote: "Hands down the best momos in Bandra! The jhol momos are amazing during Mumbai rains. Soft, hot, and full of taste!",
    author: "Rohan Mehta",
    role: "Regular Customer, Bandra"
  },
  {
    quote: "The kurkure momos are super crunchy! Hot and juicy inside, and the red chutney is just perfect. My whole gang loves this place.",
    author: "Priya Sharma",
    role: "Food Lover, Andheri"
  },
  {
    quote: "We booked their live momo stall for our anniversary party in Dadar. Every guest loved the hot steamed momos and spicy dips!",
    author: "Neha & Arjun",
    role: "Party Catering Customers, Dadar"
  }
];
