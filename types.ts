export type Currency = 'USD' | 'BDT' | 'INR';

export interface GroceryItemType {
  id: string;
  name: string;
  price: number;
  purchased: boolean;
  purchaseDate?: string; // Date stored as ISO string
}

export interface User {
  email: string;
}