"use client";

import { useState } from "react";
import Image from "next/image";
import { User, ChevronDown, ShoppingCart, Store, LogOut } from "lucide-react";
import Link from "next/link";

const UserNavbar = () => {
  const [showDropdown, setShowDropDown] = useState<boolean>(false);

  function HandleShowdropDown() {
    setShowDropDown((prev) => !prev);
  }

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
          <ShoppingCart size={21} />
        </Link>

        <div className="userDropdownWrapper">
          <button
            type="button"
            onClick={HandleShowdropDown}
            className="userDropdownTrigger"
            aria-expanded={showDropdown}
            aria-label="Open user menu"
          >
            <User size={21} />
            <ChevronDown
              size={17}
              className={`dropdownArrow ${showDropdown ? "dropdownArrowOpen" : ""}`}
            />
          </button>

          {showDropdown && (
            <div className="userDropdown">
              <div className="dropdownHeader">
                <div className="dropdownAvatar">
                  <User size={20} />
                </div>
                <div>
                  <p>My Account</p>
                  <span>Manage your account</span>
                </div>
              </div>

              <div className="dropdownDivider" />

              <Link
                href="/overview"
                className="dropdownLink"
                onClick={() => setShowDropDown(false)}
              >
                <Store size={18} />
                <span>Switch to Vendor</span>
              </Link>

              <button
                type="button"
                className="dropdownLink dropdownLogout"
                onClick={() => setShowDropDown(false)}
              >
                <LogOut size={18} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default UserNavbar;