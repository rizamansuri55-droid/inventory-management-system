import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const salesData = [
  { month: "Jan", sales: 45000 },
  { month: "Feb", sales: 60000 },
  { month: "Mar", sales: 85000 },
  { month: "Apr", sales: 120000 },
  { month: "May", sales: 150000 },
];

function Analytics() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Analytics Dashboard</h1>

      <div className="analytics-layout">

        <div className="chart-container">
          <h3>Monthly Sales Performance</h3>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={salesData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="sales"
                fill="#2563EB"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-side-card">
          <h3>Performance Summary</h3>

          <p><strong>Best Month:</strong> May</p>
          <p><strong>Revenue:</strong> ₹1.5 Lakh</p>
          <p><strong>Growth Rate:</strong> +25%</p>
          <p><strong>Top Product:</strong> Dell Latitude 5540</p>
          <p><strong>Best Warehouse:</strong> Ahmedabad Warehouse</p>
        </div>

      </div>

      <h2 style={{ marginTop: "30px", marginBottom: "15px" }}>
        Business Performance Overview
      </h2>

      <div className="analytics-summary">

        <div className="summary-card">
          <h3>15</h3>
          <p>Products</p>
        </div>

        <div className="summary-card">
          <h3>5</h3>
          <p>Warehouses</p>
        </div>

        <div className="summary-card">
          <h3>15</h3>
          <p>Suppliers</p>
        </div>

        <div className="summary-card">
          <h3>25</h3>
          <p>Orders</p>
        </div>

        <div className="summary-card">
          <h3>₹8.75L</h3>
          <p>Revenue</p>
        </div>

      </div>
    </div>
  );
}

export default Analytics;