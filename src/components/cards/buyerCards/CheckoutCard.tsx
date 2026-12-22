import Image from "next/image";
import products from "@/src/data/buyerData/products.json";

const data = products.slice(0, 4);

const CheckoutCard = () => {
  return (
    <div className="checkoutContainer">
      <h2 className="checkoutTitle">Your Cart</h2>

      <div className="checkoutList">
        {data.map((product) => (
          <div className="checkoutItem" key={product.id}>
            <div className="checkoutImageContainer">
              <Image
                src={product.picture}
                alt={product.name}
                fill
                sizes="100px"
                className="checkoutImage"
              />
            </div>

            <div className="checkoutInfo">
              <div>
                <p className="checkoutName">{product.name}</p>
                <p className="checkoutCategory">{product.type}</p>
              </div>

              <div className="checkoutBottom">
                <p className="checkoutPrice">
                  ₦{product.price.toLocaleString("en-NG")}
                </p>

                <div className="checkoutQuantity">
                  <button aria-label="Decrease quantity">−</button>
                  <span>1</span>
                  <button aria-label="Increase quantity">+</button>
                </div>
              </div>
            </div>

            <button
              className="removeItem"
              aria-label={`Remove ${product.name}`}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheckoutCard;
