
import { MenuItem } from './types';

export const GST_RATE = 0.16;

const REGULAR_PRICES = { S: 350, M: 600, L: 850, XL: 1300, XXL: 1600 };
const SPECIAL_PRICES = { Large: 1200, Family: 1700 };

export const MENU_ITEMS: MenuItem[] = [
  // Special Pizzas
  {
    id: 's1',
    name: 'Crown Crust Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=300&h=200&auto=format&fit=crop',
    category: 'SPECIAL',
    prices: SPECIAL_PRICES
  },
  {
    id: 's2',
    name: 'Doner Pizza',
    image: 'https://images.unsplash.com/photo-1601924582970-9238bcb495d9?q=80&w=300&h=200&auto=format&fit=crop',
    category: 'SPECIAL',
    prices: SPECIAL_PRICES
  },
  {
    id: 's3',
    name: 'Kabab Cheese Pizza',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=300&h=200&auto=format&fit=crop',
    category: 'SPECIAL',
    prices: SPECIAL_PRICES
  },

  // Regular Pizzas
  {
    id: 'r1',
    name: 'Chicken Tikka Pizza',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=300&h=200&auto=format&fit=crop',
    category: 'REGULAR',
    prices: REGULAR_PRICES
  },
  {
    id: 'r2',
    name: 'Chicken Fajita Pizza',
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=300&h=200&auto=format&fit=crop',
    category: 'REGULAR',
    prices: REGULAR_PRICES
  },
  {
    id: 'r3',
    name: 'Chicken Malai Pizza',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=300&h=200&auto=format&fit=crop',
    category: 'REGULAR',
    prices: REGULAR_PRICES
  },
  {
    id: 'r4',
    name: 'Chicken Creamy Pizza',
    image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=300&h=200&auto=format&fit=crop',
    category: 'REGULAR',
    prices: REGULAR_PRICES
  },
  {
    id: 'r5',
    name: 'Hot & Spicy Pizza',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=300&h=200&auto=format&fit=crop',
    category: 'REGULAR',
    prices: REGULAR_PRICES
  },
  {
    id: 'r6',
    name: 'Chicken Tandoori Pizza',
    image: 'https://images.unsplash.com/photo-1555072956-7758afb20e8f?q=80&w=300&h=200&auto=format&fit=crop',
    category: 'REGULAR',
    prices: REGULAR_PRICES
  },

  // Add-ons
  {
    id: 'a1',
    name: 'Extra Chicken Cheese',
    image: 'https://images.unsplash.com/photo-1624806992066-5ffcf7ca186b?q=80&w=300&h=200&auto=format&fit=crop',
    category: 'ADDON',
    prices: { None: 100 }
  }
];
