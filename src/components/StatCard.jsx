import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  color = "pink",
  positive = true,
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div>
          <p className="stat-title">{title}</p>
          <h2 className="stat-value">{value}</h2>
        </div>

        <div className={`stat-icon ${color}`}>
          <Icon size={23} strokeWidth={1.9} />
        </div>
      </div>

      <div className="stat-bottom">
        <span className={`stat-change ${positive ? "up" : "down"}`}>
          {positive ? (
            <ArrowUpRight size={15} />
          ) : (
            <ArrowDownRight size={15} />
          )}
          {change}
        </span>
        <span className="stat-description">{description}</span>
      </div>
    </div>
  );
}