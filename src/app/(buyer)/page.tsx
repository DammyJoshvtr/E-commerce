"use client";

import type { Product } from "@/src/types/products";

import { useState, useEffect } from "react";

import ProductCard from "@/src/components/cards/buyerCards/Card";

const MOCK_PRODUCTS_DATABASE = "http://localhost:3001/products";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        const response = await fetch(MOCK_PRODUCTS_DATABASE);

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data: Product[] = await response.json();

        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const categories = [
    "All",
    ...new Set(products.map((product) => product.type)),
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.type === selectedCategory);

  return (
    <main className="mx-4 my-4">
      {/* Categories */}
      <div className="categoryContainer">
        <h2 className="categoryTitle">Browse Categories</h2>

        <div className="categoryList">
          {categories.map((category) => (
            <button
              key={category}
              className={`categoryButton ${
                selectedCategory === category ? "activeCategory" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Products */}
      <div className="productContainer">
        {loading ? (
          <p className="loadingMessage">loading...</p>
        ) : products.length > 0 ? (
          filteredProducts?.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))
        ) : (
          <p className="emptyProductsMessage">No products found.</p>
        )}
      </div>
    </main>
  );
}
