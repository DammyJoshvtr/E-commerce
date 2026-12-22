
import Image from "next/image";
import Link from "next/link";
import { Pencil, Trash2, Eye } from "lucide-react";

type ProductCardProps = {
  id: string;
  name: string;
  slug: string;
  image: string;
  category: string;
  price: number;
  stock: number;
  sales: number;
};

const ProductCard = ({
  id,
  name,
  slug,
  image,
  category,
  price,
  stock,
  sales,
}: ProductCardProps) => {
  const status = stock > 0 ? "Active" : "Out of Stock";

  return (
    <article className="vendorProductCard">
      {/* Product Image */}
      <div className="vendorProductImage">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, 300px"
        />

        <span
          className={`productStatus ${
            stock > 0 ? "statusActive" : "statusOutOfStock"
          }`}
        >
          {status}
        </span>
      </div>

      {/* Product Information */}
      <div className="vendorProductInfo">
        <div className="vendorProductHeading">
          <div>
            <p className="vendorProductCategory">{category}</p>
            <h3 className="vendorProductName">{name}</h3>
          </div>
        </div>

        <div className="vendorProductStats">
          <div>
            <span>Price</span>
            <strong>₦{price.toLocaleString("en-NG")}</strong>
          </div>

          <div>
            <span>Stock</span>
            <strong>{stock} units</strong>
          </div>

          <div>
            <span>Sales</span>
            <strong>{sales} sold</strong>
          </div>
        </div>

        {/* Product Actions */}
        <div className="vendorProductActions">
          <Link href={`/products/${slug}`} className="productViewButton">
            <Eye size={16} />
            View
          </Link>

          <Link href={`/vendor/products/${id}/edit`} className="productEditButton">
            <Pencil size={16} />
            Edit
          </Link>

          <button
            type="button"
            className="productDeleteButton"
            aria-label={`Delete ${name}`}
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
