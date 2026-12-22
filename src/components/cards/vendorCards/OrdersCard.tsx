
import {
  Eye,
  Package,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

type OrderCardProps = {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  items: {
    productId: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  deliveryAddress: string;
  orderDate: string;
};

const OrdersCard = ({
  id,
  customer,
  items,
  totalAmount,
  paymentMethod,
  paymentStatus,
  orderStatus,
  orderDate,
}: OrderCardProps) => {
  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <article className="vendorOrderCard">

      {/* Card Header */}
      <div className="orderCardHeader">
        <div>
          <span className="orderIdLabel">ORDER ID</span>
          <h3>{id}</h3>
        </div>

        <span
          className={`orderStatus orderStatus${orderStatus.replace(/\s/g, "")}`}
        >
          {orderStatus}
        </span>
      </div>

      {/* Customer Information */}
      <div className="orderCustomer">
        <div className="orderCustomerAvatar">
          {customer.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h4>{customer.name}</h4>
          <p>{customer.email}</p>
        </div>
      </div>

      {/* Order Information */}
      <div className="orderCardDetails">

        <div className="orderDetailItem">
          <Package size={17} />
          <span>{totalItems} items</span>
        </div>

        <div className="orderDetailItem">
          <CalendarDays size={17} />
          <span>
            {new Date(orderDate).toLocaleDateString("en-NG", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>

      </div>

      {/* Payment Information */}
      <div className="orderPaymentInfo">
        <div>
          <span>Payment</span>
          <strong>{paymentMethod}</strong>
        </div>

        <span
          className={`paymentStatus paymentStatus${paymentStatus.replace(/\s/g, "")}`}
        >
          {paymentStatus}
        </span>
      </div>

      {/* Card Footer */}
      <div className="orderCardFooter">
        <div>
          <span>Total Amount</span>
          <h3>₦{totalAmount.toLocaleString("en-NG")}</h3>
        </div>

        <button type="button" className="viewOrderButton">
          View Order
          <ArrowRight size={16} />
        </button>
      </div>

    </article>
  );
};

export default OrdersCard;
