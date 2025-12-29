export interface CoffeeItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  isFavorite?: boolean;
  sizes: string[];
  defaultSize: string;
}

export interface CartItem {
  id: string;
  coffee: CoffeeItem;
  quantity: number;
  size: string;
  totalPrice: number;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
  rewardPoints: number;
}