"use client";

import Image from "next/image";

type ProductCardProps = {
  name: string;
  slug: string;
  picture: string;
  type: string;
  price: number;
  description: string;
};

type AddToCartProduct = ProductCardProps & {
  onAddToCart: () => void;
};

const ProductCard = ({
  name,
  slug,
  picture,
  type,
  price,
  description,
  onAddToCart,
}: AddToCartProduct) => {
  return (
    <article className="productCard">
      <div className="productImageContainer">
        <Image
          src={picture}
          alt={name}
          fill
          className="productImage"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>

      <div className="productInfo">
        <span className="productType">{type}</span>

        <h2 className="productName">{name}</h2>

        <p className="productDescription">{description}</p>

        <div className="productFooter">
          <p className="productPrice">₦{price.toLocaleString("en-NG")}</p>

          <button onClick={onAddToCart} className="onAddToCartButton">
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
