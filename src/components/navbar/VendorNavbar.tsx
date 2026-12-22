"use client";

import { useState } from "react";
import {
  Search,
  Bell,
  ChevronDown,
  Store,
  Settings,
  UserRound,
  ShoppingBag,
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  const [showDropdown, setShowDropDown] = useState<boolean>(false);

  function handleShowDropDown() {
    setShowDropDown((prev) => !prev);
  }

  return (
    <nav className="vendorNavbar">
      {/* Store identity */}
      <div className="vendorNavbarBrand">
        <Image src="/logo.svg" alt="Vendor Logo" width={40} height={40} />
      </div>

      {/* Search */}
      <div className="vendorSearch">
        <Search size={18} />
        <input type="text" placeholder="Search products, orders..." />
      </div>

      {/* Right actions */}
      <div className="vendorNavbarActions">
        <button className="vendorNotification" aria-label="Notifications">
          <Bell size={20} />
          <span className="notificationDot" />
        </button>

        <div className="vendorProfileWrapper">
          <div className="vendorProfile">
            <div className="vendorAvatar">DJ</div>

            <div className="vendorProfileInfo">
              <p className="vendorProfileName">Dammy Joshua</p>
              <p className="vendorProfileRole">Store Owner</p>
            </div>

            <button
              type="button"
              onClick={handleShowDropDown}
              className="vendorProfileToggle"
              aria-label="Toggle profile menu"
              aria-expanded={showDropdown}
            >
              <ChevronDown
                size={16}
                className={`vendorProfileChevron ${
                  showDropdown ? "vendorChevronOpen" : ""
                }`}
              />
            </button>
          </div>

          {/* Dropdown */}
          {showDropdown && (
            <div className="vendorProfileDropdown">
              <div className="vendorDropdownHeader">
                <div className="vendorDropdownAvatar">DJ</div>

                <div>
                  <h4>Dammy Joshua</h4>
                  <p>Store Owner</p>
                </div>
              </div>

              <div className="vendorDropdownDivider" />

              <Link
                href="/vendor/settings"
                className="vendorDropdownLink"
                onClick={() => setShowDropDown(false)}
              >
                <UserRound size={18} />
                <span>My Profile</span>
              </Link>

              <Link
                href="/vendor/settings"
                className="vendorDropdownLink"
                onClick={() => setShowDropDown(false)}
              >
                <Settings size={18} />
                <span>Account Settings</span>
              </Link>

              <div className="vendorDropdownDivider" />

              <Link
                href="/"
                className="vendorDropdownLink vendorSwitchLink"
                onClick={() => setShowDropDown(false)}
              >
                <ShoppingBag size={18} />
                <span>Switch to Buyer</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;