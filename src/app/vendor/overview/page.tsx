import OverviewCard from "@/src/components/cards/vendorCards/OverviewCard";
import overviewData from "@/src/data/vendorData/OverviewData.json";
import { Package, ShoppingBag, Wallet, Clock } from "lucide-react";

const icons = {
  package: Package,
  "shopping-bag": ShoppingBag,
  wallet: Wallet,
  clock: Clock,
};

const Overview = () => {
  return (
    <div>
      {overviewData.map((c) => {
        const Icon = icons[c.icon as keyof typeof icons];

        return (
          <div key={c.title}>
            <OverviewCard
              title={c.title}
              value={c.value}
              description={c.description}
              icon={Icon}
            />
          </div>
        );
      })}
    </div>
  );
};

export default Overview;
