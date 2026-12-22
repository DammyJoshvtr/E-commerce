
import OverviewCard from "@/src/components/cards/vendorCards/OverviewCard";
import overviewData from "@/src/data/vendorData/overviewData.json";
import { Package, ShoppingBag, Wallet, Clock, CalendarDays } from "lucide-react";

const icons = {
  package: Package,
  "shopping-bag": ShoppingBag,
  wallet: Wallet,
  clock: Clock,
};

const Overview = () => {
  return (
    <div className="vendorOverviewPage">

      {/* Welcome Header */}
      <div className="overviewWelcome">
        <div>
          <p className="overviewGreeting">Welcome back, Vendor 👋</p>
          <h1>Store Overview</h1>
          <p>Here's what's happening with your store today.</p>
        </div>

        <div className="overviewDate">
          <CalendarDays size={18} />
          <span>Dashboard Overview</span>
        </div>
      </div>

      {/* Statistics */}
      <section className="overviewStatsSection">
        <div className="overviewSectionHeading">
          <div>
            <h2>Store Performance</h2>
            <p>A quick summary of your store activities.</p>
          </div>
        </div>

        <div className="overviewCardsGrid">
          {overviewData.map((c) => {
            const Icon = icons[c.icon as keyof typeof icons];

            return (
              <OverviewCard
                key={c.title}
                title={c.title}
                value={c.value}
                description={c.description}
                icon={Icon}
              />
            );
          })}
        </div>
      </section>

      {/* Lower Dashboard Area */}
      <section className="overviewLowerSection">
        <div className="overviewPlaceholder">
          <div className="overviewPlaceholderIcon">
            <ShoppingBag size={22} />
          </div>
          <h3>Recent Orders</h3>
          <p>
            Your latest customer orders will appear here.
          </p>
        </div>

        <div className="overviewPlaceholder">
          <div className="overviewPlaceholderIcon">
            <Wallet size={22} />
          </div>
          <h3>Sales Activity</h3>
          <p>
            Track your store's sales performance over time.
          </p>
        </div>
      </section>

    </div>
  );
};

export default Overview;
