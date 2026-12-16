import Navbar from "@/src/components/Navbar";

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
    <main>
      {/* Categories */}
      <div className="categoryContainer">
        <h2>Categories: </h2>
        {categories.map((category) => (
          <button key={category} className="categoryButton">
            {category}
          </button>
        ))}
      </div>
    </main>
  );
}
