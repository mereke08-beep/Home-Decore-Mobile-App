import { ImageSourcePropType } from 'react-native';

export type WishItem = {
  id: string;
  name: string;
  price: number;
  image?: ImageSourcePropType; // require('../../assets/...') қоюға болады
};

export type WishBoard = {
  id: string;
  name: string;
  description: string;
  image?: ImageSourcePropType;
  items: WishItem[];
};

// Бастапқыда бос: бірінші экран (Your Wishlist Is Empty) көрінеді
export const initialBoards: WishBoard[] = [];

export const makeBoard = (name: string): WishBoard => ({
  id: String(Date.now()),
  name,
  description:
    'In a laoreet purus. Integer turpis quam, laoreet id orci nec, ultrices lacinia nunc. Aliquam erat vo',
  items: [
    { id: '1', name: 'Serenity Nightstand', price: 150 },
    { id: '2', name: 'Bedroom Dresser', price: 285 },
    { id: '3', name: 'Blue Table Lamp', price: 25 },
    { id: '4', name: 'Green Bed', price: 285 },
  ],
});