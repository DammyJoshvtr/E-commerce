
import {
  Package,
  ShoppingBag,
  Wallet,
  Clock,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type OverviewCardProps = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  trend?: string;
};

const OverviewCard = ({
  title,
  value,
  description,
  icon: Icon,
  trend,
}: OverviewCardProps) => {
  return (
    <div className="overviewCard">
      <div className="overviewCardTop">
        <div>
          <p className="overviewCardTitle">{title}</p>
          <h2 className="overviewCardValue">{value}</h2>
        </div>

        <div className="overviewCardIcon">
          <Icon size={22} />
        </div>
      </div>

      <div className="overviewCardFooter">
        <p className="overviewCardDescription">{description}</p>

        {trend && (
          <span className="overviewCardTrend">
            <TrendingUp size={14} />
            {trend}
          </span>
        )}
      </div>
    </div>
  );
};

export default OverviewCard;
