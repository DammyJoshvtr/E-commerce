import OverviewCard from "@/src/components/cards/vendorCards/OverviewCard";
import data from "@/src/data/vendorData/OverviewData/data.json"
import {
  Package,
  ShoppingBag,
  Wallet,
  Clock,
} from "lucide-react";


const icons = {
  package: Package,
  "shopping-bag": ShoppingBag,
  wallet: Wallet,
  clock: Clock,
};

const Overview = () => {
  return (
    <div>
      {data.map((c) => {

        const Icon = icons[c.icon as keyof typeof icons];


        return (
          <OverviewCard title={c.title} value={c.value} description={c.description} icon={Icon} />
        )
      })}
    </div>
  );
};

export default Overview;
