import Image from "next/image";
import type { CartCard } from "@/src/types/cart";

const CheckoutCard = ({ name, picture, type, price }: CartCard) => {
  return (
    <div className="checkoutContainer">
      <div className="checkoutList">
        <div className="checkoutItem">
          <div className="checkoutImageContainer">
            <Image
              src={picture}
              alt={name}
              fill
              sizes="100px"
              className="checkoutImage"
            />
          </div>

          <div className="checkoutInfo">
            <div>
              <p className="checkoutName">{name}</p>
              <p className="checkoutCategory">{type}</p>
            </div>

            <div className="checkoutBottom">
              <p className="checkoutPrice">₦{price.toLocaleString("en-NG")}</p>

              <div className="checkoutQuantity">
                <button aria-label="Decrease quantity">−</button>
                <span>1</span>
                <button aria-label="Increase quantity">+</button>
              </div>
            </div>
          </div>

          <button className="removeItem" aria-label={`Remove ${name}`}>
            ×
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutCard;
