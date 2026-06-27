import {
  Users,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  TrendingUp,
} from "lucide-react";

export default function DashboardCards({ stats }) {
  const cards = [
    {
      title: "Total Suppliers",
      value: stats.total_suppliers,
      icon: <Users size={24} />,
      color: "#3b82f6",
    },
    {
      title: "Average Trust Score",
      value: stats.average_trust_score,
      icon: <TrendingUp size={24} />,
      color: "#22c55e",
    },
    {
      title: "Low Risk",
      value: stats.low_risk,
      icon: <ShieldCheck size={24} />,
      color: "#22c55e",
    },
    {
      title: "Medium Risk",
      value: stats.medium_risk,
      icon: <ShieldAlert size={24} />,
      color: "#f59e0b",
    },
    {
      title: "High Risk",
      value: stats.high_risk,
      icon: <ShieldX size={24} />,
      color: "#ef4444",
    },
  ];

  return (
    <div className="cards">
      {cards.map((card) => (
        <div className="card" key={card.title}>
          <div
            className="card-icon"
            style={{ background: card.color }}
          >
            {card.icon}
          </div>

          <div className="card-info">
            <h4>{card.title}</h4>
            <h2>{card.value}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}