import Image from "next/image";
import { User, ChevronDown, ShoppingCart } from "lucide-react";

import Link from "next/link";

const UserNavbar = () => {
  return (
    <nav className="navbar">
      <div className="logoContainer">
        <Image src="/logo.svg" alt="Shop Logo" width={40} height={40} />
        <p className="logoText">Shop</p>
      </div>

      <div className="searchContainer">
        <input placeholder="Search Items" className="input" />
      </div>

      <div className="userContainer">
        <Link className="shoppingCartContainer" href="/cart">
          <ShoppingCart color="black" />
        </Link>
        <User color="black" />
        <ChevronDown color="black" />
      </div>
    </nav>
  );
};

export default UserNavbar;
