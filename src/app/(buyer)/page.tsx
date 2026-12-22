"use client";

import { useState } from "react";

import ProductCard from "@/src/components/cards/buyerCards/Card";
import products from "@/src/data/buyerData/products.json";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");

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
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </main>
  );
}
