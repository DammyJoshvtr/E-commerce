"use client";

import { useState } from "react";

import type { Product } from "@/src/types/products";

import useFetch from "@/src/hooks/useFetch";
import { getProducts } from "@/src/api/products";

import ProductCard from "@/src/components/cards/buyerCards/Card";
import { addToCart } from "@/src/api/cart";

export default function Home() {
  const { data, loading, error } = useFetch<Product[]>(getProducts);

  const [selectedCategory, setSelectedCategory] = useState("All");

  const products = data ?? [];

  const categories = [
    "All",
    ...new Set(products.map((product) => product.type)),
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.type === selectedCategory);

  const handleAddToCart = async (product: Product) => {
    try {
      await addToCart(product);
      alert(`${product.name} has been added to cart`);
    } catch (err) {
      console.error("Failed to add product to Cart", err);

      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <main className="mx-4 my-4">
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

      <div className="productContainer">
        {loading ? (
          <p className="loadingMessage">Loading...</p>
        ) : error ? (
          <p>{error}</p>
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={() => handleAddToCart(product)}
            />
          ))
        ) : (
          <p className="emptyProductsMessage">No products found.</p>
        )}
      </div>
    </main>
  );
}
