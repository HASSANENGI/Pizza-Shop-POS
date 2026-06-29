
export type PizzaSize = 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Large' | 'Family' | 'None';

export type MenuItemCategory = 'SPECIAL' | 'REGULAR' | 'ADDON';

export interface MenuItem {
  id: string;
  name: string;
  image: string;
  category: MenuItemCategory;
  prices: Partial<Record<PizzaSize, number>>;
}

export interface OrderItem {
  cartItemId: string;
  menuItem: MenuItem;
  size: PizzaSize;
  quantity: number;
  lineTotal: number;
}

export interface OrderDetails {
  items: OrderItem[];
  customerName: string;
  includeGst: boolean;
  paymentMethod: 'Cash' | 'Online';
  orderId: string;
  timestamp: string;
  subtotal: number;
  gst: number;
  total: number;
}

export enum AppScreen {
  LOGIN = 'LOGIN',
  POS = 'POS',
  RECEIPT = 'RECEIPT'
}
