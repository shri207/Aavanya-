export interface Dish {
  id: string;
  name: string;
  nativeName?: string;
  description: string;
  price: number;
  category: 'all' | 'dosa' | 'meals' | 'specialty' | 'sweets' | 'beverages';
  tag?: string;
  image: string;
  spiceLevel?: 1 | 2 | 3; // 1: Mild, 2: Medium, 3: Fiery
  isJainAvailable?: boolean;
  isGlutenFree?: boolean;
  calories?: string;
  story?: string;
  ingredients?: string[];
}

export interface ExperienceFeature {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  iconName: string;
  tag: string;
}

export interface SeasonalSpecial {
  id: string;
  title: string;
  subtitle: string;
  edition: string;
  description: string;
  price: number;
  image: string;
  availableUntil: string;
  highlights: string[];
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  dishRecommended: string;
  verifiedGuest: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'restaurant' | 'dosa' | 'meals' | 'pongal' | 'idli' | 'family' | 'kitchen';
  image: string;
  caption: string;
  span?: string;
}

export interface ReservationDetails {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  seatingArea: 'courtyard' | 'sanctuary' | 'private_verandah';
  specialOccasion?: string;
  dietaryNotes?: string;
}
