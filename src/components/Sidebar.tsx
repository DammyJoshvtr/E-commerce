"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Settings,
  Layout,
} from "lucide-react";

const Sidebar = () => {
  const pathname = usePathname();

  const navLink = [
    {
      name: "Overview",
      href: "/overview",
      icon: <LayoutDashboard size={19} />,
    },
    {
      name: "Products",
      href: "/products",
      icon: <Package size={19} />,
    },
    {
      name: "Orders",
      href: "/orders",
      icon: <ShoppingBag size={19} />,
    },
    {
      name: "Settings",
      href: "/settings",
      icon: <Settings size={19} />,
    },
  ];

  return (
    <aside className="sidebarContainer">
      <div className="sidebarHeader">
        <p className="sidebarLabel">WORKSPACE</p>
      </div>

      <nav className="sidebarNavigation">
        {navLink.map((link) => {
          const isActive =
            pathname === link.href ||
            (link.href !== "/vendor" && pathname.startsWith(`${link.href}/`));

          return (
            <Link
              href={link.href}
              className={
                isActive ? "sidebarLink activeSidebarLink" : "sidebarLink"
              }
              key={link.name}
            >
              {link.icon}
              <span>{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebarFooter">
        <p>MiniCommerce Vendor Portal</p>
        <span>Manage your store with ease.</span>
      </div>
    </aside>
  );
};

export default Sidebar;
