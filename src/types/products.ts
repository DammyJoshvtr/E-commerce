export interface Product {
  id: number;
  name: string;
  slug: string;
  picture: string;
  type: string;
  price: number;
  description: string;
  stock: number;
  rating: number;
  featured: boolean;
}