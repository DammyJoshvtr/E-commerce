
import Link from "next/link";
import { LayoutDashboard, Package, ShoppingBag, Settings } from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="sidebarContainer">
      <div className="sidebarHeader">
        <p className="sidebarLabel">WORKSPACE</p>
      </div>

      <nav className="sidebarNavigation">
        <Link href="/vendor" className="sidebarLink activeSidebarLink">
          <LayoutDashboard size={19} />
          <span>Overview</span>
        </Link>

        <Link href="/vendor/products" className="sidebarLink">
          <Package size={19} />
          <span>Products</span>
        </Link>

        <Link href="/vendor/orders" className="sidebarLink">
          <ShoppingBag size={19} />
          <span>Orders</span>
        </Link>

        <Link href="/vendor/settings" className="sidebarLink">
          <Settings size={19} />
          <span>Settings</span>
        </Link>
      </nav>

      <div className="sidebarFooter">
        <p>MiniCommerce Vendor Portal</p>
        <span>Manage your store with ease.</span>
      </div>
    </aside>
  );
};

export default Sidebar;
