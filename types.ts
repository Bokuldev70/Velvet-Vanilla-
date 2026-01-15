
export type Category = 'Desserts' | 'Ice Cream' | 'Chocolate' | 'Gift Boxes';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserReview {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
}
