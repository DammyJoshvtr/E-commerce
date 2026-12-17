
import { Search, Bell, ChevronDown, Store } from "lucide-react";

import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="vendorNavbar">
      {/* Store identity */}
      <div className="vendorNavbarBrand">
        <Image src="/logo.svg" alt="Vendor Logo" width={40} height={40} />
      </div>

      {/* Search */}
      <div className="vendorSearch">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search products, orders..."
        />
      </div>

      {/* Right actions */}
      <div className="vendorNavbarActions">
        <button
          className="vendorNotification"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="notificationDot" />
        </button>

        <div className="vendorProfile">
          <div className="vendorAvatar">DJ</div>

          <div className="vendorProfileInfo">
            <p className="vendorProfileName">Dammy Joshua</p>
            <p className="vendorProfileRole">Store Owner</p>
          </div>

          <ChevronDown size={16} className="vendorProfileChevron" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;