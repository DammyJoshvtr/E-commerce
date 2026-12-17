import UserNavbar from "@/src/components/navbar/UserNavbar";

const BuyerLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <>
      <UserNavbar />
      {children}
    </>
  );
};

export default BuyerLayout;
