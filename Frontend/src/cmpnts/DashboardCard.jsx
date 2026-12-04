
import {
  Package,
  Warehouse,
  Users,
  ShoppingCart,
  Truck,
  IndianRupee,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";

const iconMap = {
  Products: Package,
  Warehouses: Warehouse,
  Suppliers: Users,
  Orders: ShoppingCart,
  Shipments: Truck,
  Revenue: IndianRupee,
  "Low Stock": AlertTriangle,
  Sales: TrendingUp,
};

function DashboardCard({ title, value, change, color = "#2563eb" }) {
  const Icon = iconMap[title] || Package;

  return (
    <div className="dashboard-card">
      <div className="dashboard-card-top">
        <div
          className="dashboard-card-icon"
          style={{ color, backgroundColor: `${color}15` }}
        >
          <Icon size={22} />
        </div>

        {change && (
          <span className="dashboard-card-change">
            {change}
          </span>
        )}
      </div>

      <h2 className="card-value">{value}</h2>
      <p className="card-title">{title}</p>
    </div>
  );
}

export default DashboardCard;
