import { Dish, ExperienceFeature, SeasonalSpecial, Review, GalleryItem } from '../types';

export const SIGNATURE_DISHES: Dish[] = [
  {
    id: 'ghee-podi-dosa',
    name: 'Ghee Podi Dosa',
    nativeName: 'நெய் பொடி தோசை',
    description: 'Crisped to golden perfection in artisanal A2 cow ghee, generously dusted with homemade roasted gun-powder lentil podi.',
    price: 220,
    category: 'dosa',
    tag: 'House Favorite',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=900',
    spiceLevel: 2,
    isJainAvailable: true,
    isGlutenFree: true,
    calories: '380 kcal',
    story: 'Prepared using traditional stone-ground batter fermented naturally for 14 hours. Slow cooked on iron griddles with pure Desi ghee and spiked with freshly roasted Malabar red chili podi.',
    ingredients: ['Fermented Rice & Urad Batter', 'A2 Desi Ghee', 'Hand-roasted Lentil Podi', 'Curry Leaves', 'Sesame Seeds']
  },
  {
    id: 'thatte-idli',
    name: 'Karnataka Thatte Idli',
    nativeName: 'ತಟ್ಟೆ ಇಡ್ಲಿ',
    description: 'Pillow-soft, extra large steamed rice cake brushed with aromatic spiced ghee, accompanied by coconut chutney and hot sambar.',
    price: 180,
    category: 'specialty',
    tag: 'Classic Heritage',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=900',
    spiceLevel: 1,
    isJainAvailable: true,
    isGlutenFree: true,
    calories: '260 kcal',
    story: 'Inspired by Bidadi thatte idlis. Steam-cooked in hand-forged circular plates using heritage idli rice to achieve cloud-like fluffiness that melts seamlessly on the palate.',
    ingredients: ['Parboiled Heritage Rice', 'Whole White Urad Dal', 'Organic A2 Ghee', 'Fresh Coconut']
  },
  {
    id: 'andhra-punugulu',
    name: 'Andhra Punugulu',
    nativeName: 'ఆంధ్ర పునుగులు',
    description: 'Crispy fried golden batter dumplings infused with crushed cumin, green chilies, and served with spicy peanut sesame chutney.',
    price: 195,
    category: 'specialty',
    tag: 'Evening Special',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=900',
    spiceLevel: 2,
    isJainAvailable: false,
    isGlutenFree: false,
    calories: '320 kcal',
    story: 'A beloved Andhra street-food delicacy elevated for royal dining. Crisp on the exterior with a light, pillowy centre bursting with roasted cumin and ginger notes.',
    ingredients: ['Sour Rice Batter', 'Roasted Cumin', 'Green Chili', 'Chopped Onions', 'Peanut Chutney']
  },
  {
    id: 'chakkara-pongal',
    name: 'Temple Chakkara Pongal',
    nativeName: 'சக்கரை பொங்கல்',
    description: 'Rich temple-style sweet delicacy crafted with fragrant raw rice, split yellow moong dal, organic jaggery, cardamom, and ghee-fried cashews.',
    price: 210,
    category: 'sweets',
    tag: 'Sacred Recipe',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=900',
    spiceLevel: 1,
    isJainAvailable: true,
    isGlutenFree: true,
    calories: '410 kcal',
    story: 'Recreated from temple kitchen prasad recipes. Slow-cooked in heavy bronze urns (Uruli) with dark unrefined palm jaggery, green cardamom pods, and edible camphor.',
    ingredients: ['Seeraga Samba Rice', 'Moong Dal', 'Organic Palm Jaggery', 'Green Cardamom', 'Golden Cashews', 'A2 Ghee']
  },
  {
    id: 'poori-aamras',
    name: 'Puffed Poori with Alphonso Aamras',
    nativeName: 'பூரி & ஆம்ரஸ்',
    description: 'Warm fluffy golden wheat pooris accompanied by chilled, pureed Ratnagiri Alphonso mango nectar infused with saffron and cardamom.',
    price: 260,
    category: 'specialty',
    tag: 'Seasonal Royalty',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=900',
    spiceLevel: 1,
    isJainAvailable: true,
    isGlutenFree: false,
    calories: '450 kcal',
    story: 'A prized summer celebration delicacy. Hand-pulled whole wheat pooris fried light and airy, served beside single-origin Alphonso mango pulp infused with Kashmir saffron threads.',
    ingredients: ['Stone-milled Whole Wheat', 'Ratnagiri Alphonso Mango', 'Kashmiri Saffron', 'Saffron & Pistachios']
  },
  {
    id: 'south-indian-meals',
    name: 'Kanchi Cafe Royal South Indian Thali',
    nativeName: 'ராஜ விருந்து',
    description: 'An elaborate 14-item traditional feast served on a fresh banana leaf including Vatha Kuzhambu, Drumstick Sambar, Pepper Rasam, Poriyal, Curd & Payasam.',
    price: 380,
    category: 'meals',
    tag: 'Signature Feast',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&q=80&w=900',
    spiceLevel: 2,
    isJainAvailable: true,
    isGlutenFree: true,
    calories: '680 kcal',
    story: 'A complete nutritional symphony rooted in Ayurvedic principles of six taste dimensions (Shadrasa). Prepared fresh twice daily without artificial preservatives.',
    ingredients: ['Sona Masoori Steamed Rice', 'Drumstick Sambar', 'Tomato Pepper Rasam', 'Avial', 'Kootu', 'Appalam', 'Elaneer Payasam']
  },
  {
    id: 'kumbakonam-filter-coffee',
    name: 'Kumbakonam Brass Filter Coffee',
    nativeName: 'கும்பகோணம் டிகிரி காபி',
    description: 'Freshly brewed 80:20 chicory blend poured with high-froth aerating flourish into traditional brass Davarah and tumbler.',
    price: 90,
    category: 'beverages',
    tag: 'Morning Ritual',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=900',
    spiceLevel: 1,
    isJainAvailable: true,
    isGlutenFree: true,
    calories: '110 kcal',
    story: 'Dark roasted Arabica and Robusta coffee beans sourced from shade-grown estates in Chikmagalur, decocted using classic brass drip filters.',
    ingredients: ['Chikmagalur Coffee Decoction', 'Full Cream Milk', 'Raw Sugar']
  },
  {
    id: 'hyderabadi-pesarattu',
    name: 'MLA Upma Pesarattu',
    nativeName: 'ఎమ్మెల్యే ఉప్మా పెసరట్టు',
    description: 'Nutritious green gram moong crepe stuffed with hot ginger-flavored rava upma and served with ginger-tamarind allam pachadi.',
    price: 240,
    category: 'dosa',
    tag: 'Andhra Icon',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=900',
    spiceLevel: 2,
    isJainAvailable: false,
    isGlutenFree: false,
    calories: '410 kcal',
    story: 'Originating from MLA hostels in Hyderabad, this protein-rich whole green moong crepe is paired with comforting semolina upma.',
    ingredients: ['Whole Green Moong', 'Ginger Rava Upma', 'Allam Chutney', 'Ghee']
  }
];

export const EXPERIENCE_PANELS: ExperienceFeature[] = [
  {
    id: 'temple-architecture',
    title: 'Temple-Inspired Courtyards',
    subtitle: 'Contemporary Serenity',
    description: 'Carved sandstone columns, open-air central water courts, and brass oil lamps recreate the meditative tranquil atmosphere of South Indian heritage sanctuaries.',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1200',
    iconName: 'Landmark',
    tag: 'Architectural Harmony'
  },
  {
    id: 'hygienic-kitchen',
    title: 'Open Transparent Kitchen',
    subtitle: 'Zero Compromise Cleanliness',
    description: 'Guests can observe our immaculate stainless-steel cooking theater where traditional brass kettles meet modern medical-grade water purification.',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200',
    iconName: 'Sparkles',
    tag: 'Hospitality Gold Standard'
  },
  {
    id: 'family-dining',
    title: 'Spacious Family Sanctuaries',
    subtitle: 'Warmth & Belonging',
    description: 'Generous teakwood seating arrangements with private partitions, designed for relaxed Sunday family gatherings and joyful feast occasions.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200',
    iconName: 'Users',
    tag: 'Gatherings & Celebrations'
  },
  {
    id: 'natural-lighting',
    title: 'Sunlit Courtyard Louvers',
    subtitle: 'Organic Ambiance',
    description: 'Filtered sunlight streams through wooden jali grilles, illuminating lush monstera and lotus ponds throughout breakfast, lunch, and high-tea hours.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    iconName: 'Sun',
    tag: 'Natural Well-Being'
  }
];

export const SEASONAL_SPECIALS: SeasonalSpecial[] = [
  {
    id: 'special-poori-aamras',
    title: 'Summer Heritage Combo',
    subtitle: 'Puffed Poori & Alphonso Aamras',
    edition: 'Limited Edition • Summer 2026',
    description: 'Golden puffed pooris fried in pure ghee paired with single-estate Ratnagiri Alphonso pulp topped with silver leaf and pistachios.',
    price: 280,
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=900',
    availableUntil: 'Ends in 12 Days',
    highlights: ['Single-Estate Ratnagiri Alphonso', 'Pure A2 Ghee Pooris', 'No Added Sugar or Preservatives']
  },
  {
    id: 'elaneer-payasam',
    title: 'Tender Coconut Elaneer Payasam',
    subtitle: 'Cooling Sacred Dessert',
    edition: 'Seasonal Highlight',
    description: 'Silky dessert infused with fresh tender coconut water, shaved coconut meat, and condensed buffalo milk simmered with green cardamom.',
    price: 210,
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=900',
    availableUntil: 'Daily Fresh Batch at 12 PM',
    highlights: ['100% Fresh Coastal Coconuts', 'Naturally Cooling', 'Subtle Cardamom Infusion']
  },
  {
    id: 'filter-coffee-tasting',
    title: 'Kumbakonam Filter Coffee Flight',
    subtitle: 'Davao, Chikmagalur & Coorg Blends',
    edition: 'Barista Heritage Flight',
    description: 'A curated tasting set of three single-estate filter coffees ranging from medium spiced roast to velvety dark chicory infusion.',
    price: 190,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=900',
    availableUntil: 'Available All Day',
    highlights: ['Hand-poured in Brass Davarah', 'Artisanal Jaggery Syrup', 'Traditional Aeration Method']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Ananya Ramachandran',
    location: 'Jubilee Hills, Hyderabad',
    rating: 5,
    date: '3 days ago',
    comment: 'Kanchi Cafe - Kompally feels like stepping into a serene Chettinad courtyard. The Ghee Podi Dosa has the crispest texture I have ever tasted in Hyderabad, and the open kitchen gives complete peace of mind.',
    dishRecommended: 'Ghee Podi Dosa & Filter Coffee',
    verifiedGuest: true
  },
  {
    id: 'rev-2',
    author: 'Vikramaditya K.',
    location: 'Gachibowli, Hyderabad',
    rating: 5,
    date: '1 week ago',
    comment: 'Brought my parents here for the Royal South Indian Thali. The attention to traditional flavors without making it heavy or greasy is remarkable. Cleanliness is 10/10.',
    dishRecommended: 'Royal South Indian Thali',
    verifiedGuest: true
  },
  {
    id: 'rev-3',
    author: 'Dr. Meera Iyer',
    location: 'Kompally, Hyderabad',
    rating: 5,
    date: '2 weeks ago',
    comment: 'The architectural design is breathtaking! Soft stone pillars, brass oil lamps, and calming classical sitar music in the background. The Thatte Idli melts like butter.',
    dishRecommended: 'Karnataka Thatte Idli',
    verifiedGuest: true
  },
  {
    id: 'rev-4',
    author: 'Suresh Reddy',
    location: 'Banjara Hills, Hyderabad',
    rating: 4,
    date: '3 weeks ago',
    comment: 'Exceptional hygiene and super fast self-service option during rush breakfast hours. The Poori with Aamras reminded me of my grandmother’s summer cooking.',
    dishRecommended: 'Poori with Aamras',
    verifiedGuest: true
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Central Temple Courtyard',
    category: 'restaurant',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=900',
    caption: 'Sandstone pillars bathed in golden morning light.',
    span: 'col-span-1 md:col-span-2'
  },
  {
    id: 'gal-2',
    title: 'Golden Ghee Podi Dosa',
    category: 'dosa',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=900',
    caption: 'Crisped with A2 Desi ghee and homemade lentil podi.'
  },
  {
    id: 'gal-3',
    title: 'Royal Banana Leaf Feast',
    category: 'meals',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&q=80&w=900',
    caption: 'Fourteen authentic South Indian preparations.'
  },
  {
    id: 'gal-4',
    title: 'Uruli Chakkara Pongal',
    category: 'pongal',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=900',
    caption: 'Slow-cooked with organic palm jaggery & cardamom.'
  },
  {
    id: 'gal-5',
    title: 'Pillow-soft Thatte Idli',
    category: 'idli',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=900',
    caption: 'Steamed in traditional bronze molds.'
  },
  {
    id: 'gal-6',
    title: 'Open Cooking Theater',
    category: 'kitchen',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=900',
    caption: 'Hospitality gold-standard hygiene and live pouring.',
    span: 'col-span-1 md:col-span-2'
  },
  {
    id: 'gal-7',
    title: 'Family Dining Verandah',
    category: 'family',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=900',
    caption: 'Private teakwood seating for family moments.'
  }
];
