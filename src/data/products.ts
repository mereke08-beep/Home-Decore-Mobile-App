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
