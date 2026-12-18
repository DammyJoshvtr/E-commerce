import OverviewCard from "@/src/components/cards/vendorCards/OverviewCard";
import data from "@/src/data/vendorData/OverviewData/data.json"

const Overview = () => {
  return (
    <div>
      {data.map((c) => {
        return (
          <OverviewCard title={c.title} value={c.value} description={c.description} icon={c.icon} />
        )
      })}
    </div>
  );
};

export default Overview;
