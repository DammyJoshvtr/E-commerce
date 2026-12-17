  import VendorNavbar from "@/src/components/navbar/VendorNavbar";
  import Sidebar from "@/src/components/Sidebar";

  const VendorLayout = ({
    children,
  }: Readonly<{ children: React.ReactNode }>) => {
    return (
      <div className="vendorLayout">
        <VendorNavbar />

        <div className="vendorBody">
          <Sidebar />

          <main className="vendorMain">{children}</main>
        </div>
      </div>
    );
  };

  export default VendorLayout;
