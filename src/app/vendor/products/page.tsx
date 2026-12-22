
import ProductsCard from "@/src/components/cards/vendorCards/ProductsCard";
import products from "@/src/data/vendorData/products.json";
import { Plus, Package, Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";

const Page = () => {
  return (
    <div className="productsPage">

      {/* Page Header */}
      <div className="productsPageHeader">
        <div>
          <div className="productsBreadcrumb">
            Vendor Dashboard / Products
          </div>

          <h1 className="productsPageTitle">My Products</h1>

          <p className="productsPageSubtitle">
            Manage your products, monitor inventory and keep your store updated.
          </p>
        </div>

        <Link href="/vendor/products/new" className="addProductButton">
          <Plus size={19} />
          Add New Product
        </Link>
      </div>

      {/* Summary */}
      <div className="productsSummary">
        <div className="productsSummaryIcon">
          <Package size={23} />
        </div>

        <div>
          <p>Total Products</p>
          <h2>{products.length}</h2>
        </div>

        <span className="productsSummaryNote">
          Listed in your store
        </span>
      </div>

      {/* Toolbar */}
      <div className="productsToolbar">
        <div className="productsSearch">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search products..."
          />
        </div>

        <button className="productsFilterButton">
          <SlidersHorizontal size={17} />
          Filter
        </button>
      </div>

      {/* Products Section */}
      <div className="productsSectionHeader">
        <div>
          <h2>All Products</h2>
          <p>Browse and manage your listed products.</p>
        </div>

        <span>{products.length} products</span>
      </div>

      <div className="vendorProductsGrid">
        {products.map((p) => (
          <ProductsCard key={p.id} {...p} />
        ))}
      </div>

    </div>
  );
};

export default Page;
