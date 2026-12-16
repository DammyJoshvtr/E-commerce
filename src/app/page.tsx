import ProductCard from "@/src/components/cards/Card";
import products from "@/src/data/products.json";

export default function Home() {
  const categories = [
    "All",
    "Electronics",
    "Clothes",
    "Shoes",
    "Accessories",
    "Books",
  ];

  return (
    <main className="mx-4 my-4">
      {/* Categories */}
      <div className="categoryContainer">
        <h2 className="categoryTitle">Browse Categories</h2>

        <div className="categoryList">
          {categories.map((category) => (
            <button key={category} className="categoryButton">
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Product Card */}
      <div className="productContainer">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            slug={product.slug}
            picture={product.picture}
            type={product.type}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </main>
  );
}
