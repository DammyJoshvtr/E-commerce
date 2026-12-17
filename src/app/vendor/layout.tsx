import VendorNavbar from "@/src/components/navbar/VendorNavbar";
// import VendorSidebar from "@/src/components/sidebar/VendorSidebar";

const VendorLayout = ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div className="vendorLayout">
      <VendorNavbar />

      <div className="vendorBody">
        {/* <VendorSidebar /> */}

        <main className="vendorMain">{children}</main>
      </div>
    </div>
  );
};

export default VendorLayout;
