
import type { Product } from "@/src/types/products";

const MOCK_PRODUCTS_DATABASE = "http://localhost:3001/products";

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(MOCK_PRODUCTS_DATABASE);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data: Product[] = await response.json();

  return data;
}
