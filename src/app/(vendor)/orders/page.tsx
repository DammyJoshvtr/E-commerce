import OrdersCard from "@/src/components/cards/vendorCards/OrdersCard";
import order from "@/src/data/vendorData/order.json";
import { ShoppingBag, ClipboardList } from "lucide-react";

const Page = () => {
  return (
    <div className="vendorOrdersPage">
      {/* Page Header */}
      <div className="ordersPageHeader">
        <div>
          <p className="ordersBreadcrumb">Vendor Dashboard / Orders</p>
          <h1>Orders</h1>
          <p>Manage and track orders placed by your customers.</p>
        </div>

        <div className="ordersHeaderIcon">
          <ShoppingBag size={22} />
          <span>Order Management</span>
        </div>
      </div>

      {/* Orders Summary */}
      <div className="ordersSummary">
        <div className="ordersSummaryIcon">
          <ClipboardList size={23} />
        </div>

        <div>
          <p>Total Orders</p>
          <h2>{order.length}</h2>
        </div>

        <span className="ordersSummaryNote">Orders received by your store</span>
      </div>

      {/* Orders Section */}
      <section className="ordersListSection">
        <div className="ordersSectionHeader">
          <div>
            <h2>All Orders</h2>
            <p>View and manage all customer orders.</p>
          </div>

          <span>{order.length} orders</span>
        </div>

        <div className="vendorOrdersGrid">
          {order.map((o) => (
            <OrdersCard key={o.id} {...o} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Page;
