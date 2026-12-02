import { ImageSourcePropType } from 'react-native';

export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  emoji: string; // сурет жоқ кезде көрсетілетін placeholder
  // Сурет assets папкасына қойылған соң осылай қосыңыз:
  // image: require('../../assets/sofa.png')
  image?: ImageSourcePropType;
};

const LOREM =
  'Lorem ipsum dolor sit amet consectetur. Odio neque commodo sit eeinen quis magna. Auctor neque id pharetra gravida. Libero scelerisque sit amet volutpat nunc nec facilisi adipiscing. Augue mollis amet.';

export const products: Product[] = [
  { id: '1', name: 'Luxe Lounge Sofa', price: 220.0, category: 'Living Room', description: LOREM, emoji: '🛋️' },
  { id: '2', name: 'Stylish Clock', price: 59.99, category: 'Decorative Light', description: LOREM, emoji: '🕒' },
  { id: '3', name: 'Serenity Nightstand', price: 89.99, category: 'Bed', description: LOREM, emoji: '🪑' },
  { id: '4', name: 'Stylish Sofa', price: 199.99, category: 'Living Room', description: LOREM, emoji: '🛋️' },
  { id: '5', name: 'Modern Shelf', price: 120.0, category: 'Living Room', description: LOREM, emoji: '🗄️' },
  { id: '6', name: 'Ceramic Vase', price: 35.5, category: 'Decorative Light', description: LOREM, emoji: '🏺' },
];

// Bedroom (Top Menu) бетіндегі кереуеттер
export const bedProducts: Product[] = [
  { id: 'b1', name: 'Single Bed', price: 294.0, category: 'Bed', description: LOREM, emoji: '🛏️' },
  { id: 'b2', name: 'Green Bed', price: 285.0, category: 'Bed', description: LOREM, emoji: '🛏️' },
  { id: 'b3', name: 'Brown Bed', price: 280.0, category: 'Bed', description: LOREM, emoji: '🛏️' },
  { id: 'b4', name: 'King Bed', price: 405.0, category: 'Bed', description: LOREM, emoji: '🛏️' },
  { id: 'b5', name: 'Trundle Bed', price: 420.0, category: 'Bed', description: LOREM, emoji: '🛏️' },
];

// Living Room → Sofa бетіндегі дивандар
export const sofaProducts: Product[] = [
  { id: 's1', name: 'Luxe Lounge Sofa', price: 420.0, category: 'Living Room', description: LOREM, emoji: '🛋️' },
  { id: 's2', name: 'Contemporary Sofa', price: 320.0, category: 'Living Room', description: LOREM, emoji: '🛋️' },
  { id: 's3', name: 'Chesterfield Sofa', price: 220.0, category: 'Living Room', description: LOREM, emoji: '🛋️' },
  { id: 's4', name: 'Scandinavian Sofa', price: 410.0, category: 'Living Room', description: LOREM, emoji: '🛋️' },
  { id: 's5', name: 'Velvet Sofa', price: 520.0, category: 'Living Room', description: LOREM, emoji: '🛋️' },
];

// Kitchen → Auxiliary furniture бетіндегі жиһаз
export const kitchenProducts: Product[] = [
  { id: 'k1', name: 'Kitchen Hutch', price: 620.0, category: 'Kitchen', description: LOREM, emoji: '🗄️' },
  { id: 'k2', name: 'Vintage Cabinet', price: 270.0, category: 'Kitchen', description: LOREM, emoji: '🚪' },
  { id: 'k3', name: 'Marble Shelving', price: 80.0, category: 'Kitchen', description: LOREM, emoji: '🍽️' },
  { id: 'k4', name: 'Kitchen Shelving', price: 40.0, category: 'Kitchen', description: LOREM, emoji: '🧺' },
  { id: 'k5', name: 'Wooden Kitchen', price: 680.0, category: 'Kitchen', description: LOREM, emoji: '🗄️' },
];

// Dining Room → Dining Table бетіндегі үстелдер
export const diningProducts: Product[] = [
  { id: 'd1', name: 'Deluxe Table', price: 420.0, category: 'Dining Room', description: LOREM, emoji: '🍽️' },
  { id: 'd2', name: 'Modern Table', price: 320.0, category: 'Dining Room', description: LOREM, emoji: '🍽️' },
  { id: 'd3', name: 'Modern Glass Table', price: 220.0, category: 'Dining Room', description: LOREM, emoji: '🪑' },
  { id: 'd4', name: 'Bohemian Table', price: 410.0, category: 'Dining Room', description: LOREM, emoji: '🪑' },
  { id: 'd5', name: 'Glass Table', price: 220.0, category: 'Dining Room', description: LOREM, emoji: '🪑' },
];

// Office → Desk бетіндегі үстелдер
export const deskProducts: Product[] = [
  { id: 'o1', name: 'Classic Desktop', price: 238.99, category: 'Office', description: LOREM, emoji: '🖥️' },
  { id: 'o2', name: 'Modern Desktop', price: 457.0, category: 'Office', description: LOREM, emoji: '🖥️' },
  { id: 'o3', name: 'Minimalist Desktop', price: 189.0, category: 'Office', description: LOREM, emoji: '💻' },
  { id: 'o4', name: 'Bronze Desktop', price: 282.0, category: 'Office', description: LOREM, emoji: '💻' },
  { id: 'o5', name: 'White Desktop', price: 520.0, category: 'Office', description: LOREM, emoji: '🖥️' },
];

// Best Seller бетіндегі тауарлар
export const bestSellerProducts: Product[] = [
  { id: 'bs1', name: 'Green Bed', price: 285.0, category: 'Best Seller', description: LOREM, emoji: '🛏️' },
  { id: 'bs2', name: 'Kitchen Cart', price: 40.0, category: 'Best Seller', description: LOREM, emoji: '🛒' },
  { id: 'bs3', name: 'Kitchen Shelving', price: 15.0, category: 'Best Seller', description: LOREM, emoji: '🧺' },
  { id: 'bs4', name: 'Kitchen Hutch', price: 620.0, category: 'Best Seller', description: LOREM, emoji: '🗄️' },
];

// New Collection бетіндегі тауарлар
export const newCollectionProducts: Product[] = [
  { id: 'nc1', name: 'Aluminum Chair', price: 120.0, category: 'New Collection', description: LOREM, emoji: '🪑' },
  { id: 'nc2', name: 'Elegance Chair', price: 126.0, category: 'New Collection', description: LOREM, emoji: '🪑' },
  { id: 'nc3', name: 'Modern Sofa', price: 200.0, category: 'New Collection', description: LOREM, emoji: '🛋️' },
  { id: 'nc4', name: 'Stylish Chair', price: 120.0, category: 'New Collection', description: LOREM, emoji: '🪑' },
];
