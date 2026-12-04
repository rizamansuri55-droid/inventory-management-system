
import DashboardCard from "../cmpnts/DashboardCard";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";

import {
  ArrowUpRight,
  AlertTriangle,
  Package,
  Truck,
  Clock,
  ArrowRight,
} from "lucide-react";

// MONTHLY REVENUE DATA
const revenueData = [
  { month: "Jul", revenue: 45000 },
  { month: "Aug", revenue: 65000 },
  { month: "Sep", revenue: 55000 },
  { month: "Oct", revenue: 85000 },
  { month: "Nov", revenue: 70000 },
  { month: "Dec", revenue: 150000 },
];

// STOCK DISTRIBUTION
const stockData = [
  { name: "Electronics", value: 45 },
  { name: "Furniture", value: 25 },
  { name: "Stationery", value: 20 },
  { name: "Others", value: 10 },
];

const stockColors = [
  "#2563eb",
  "#0d9488",
  "#f59e0b",
  "#8b5cf6",
];

// WAREHOUSE DATA
const warehouseData = [
  { name: "Ahmedabad", stock: 85 },
  { name: "Vadodara", stock: 70 },
  { name: "Surat", stock: 92 },
  { name: "Rajkot", stock: 65 },
];

// RECENT TRANSACTIONS
const transactions = [
  {
    id: "ORD-1024",
    product: "Dell Latitude 5540",
    type: "Sale",
    quantity: "5 Units",
    status: "Completed",
    date: "02 Dec 2026",
  },
  {
    id: "PUR-012",
    product: "HP LaserJet Pro",
    type: "Purchase",
    quantity: "10 Units",
    status: "Processing",
    date: "02 Dec 2026",
  },
  {
    id: "SHP-204",
    product: "Office Chair",
    type: "Shipment",
    quantity: "8 Units",
    status: "In Transit",
    date: "01 Dec 2026",
  },
  {
    id: "ORD-1020",
    product: "A4 Paper Bundle",
    type: "Sale",
    quantity: "20 Units",
    status: "Completed",
    date: "01 Dec 2026",
  },
];

function Dashboard() {
  return (
    <div className="dashboard">

      {/* PAGE HEADER */}

      <div className="dashboard-page-header">
        <div>
          <h1>Dashboard Overview</h1>
          <p>
            Welcome back, Admin! Here's what's happening
            with your inventory today.
          </p>
        </div>

        <div className="dashboard-date-box">
          <Clock size={16} />
          <span>02 December 2026</span>
        </div>
      </div>

      {/* KPI CARDS */}

      <div className="cards">

        <DashboardCard
          title="Products"
          value="15"
          change="+8.2%"
          color="#2563eb"
        />

        <DashboardCard
          title="Warehouses"
          value="5"
          color="#0d9488"
        />

        <DashboardCard
          title="Suppliers"
          value="15"
          change="+4.5%"
          color="#8b5cf6"
        />

        <DashboardCard
          title="Orders"
          value="25"
          change="+12.5%"
          color="#f59e0b"
        />

        <DashboardCard
          title="Shipments"
          value="10"
          color="#0891b2"
        />

        <DashboardCard
          title="Sales"
          value="15"
          change="+6.4%"
          color="#16a34a"
        />

        <DashboardCard
          title="Revenue"
          value="₹8.75 L"
          change="+14.8%"
          color="#2563eb"
        />

        <DashboardCard
          title="Low Stock"
          value="2"
          color="#dc2626"
        />

      </div>

      {/* REVENUE AND INVENTORY CHARTS */}

      <div className="erp-chart-grid">

        <div className="erp-panel revenue-panel">

          <div className="erp-panel-header">
            <div>
              <h2>Revenue Overview</h2>
              <p>Monthly revenue performance</p>
            </div>

            <span className="erp-period">Last 6 Months</span>
          </div>

          <div className="revenue-highlight">
            <div>
              <h2>₹1,50,000</h2>
              <p>Revenue this month</p>
            </div>

            <span className="positive-trend">
              <ArrowUpRight size={16} />
              14.8%
            </span>
          </div>

          <div className="erp-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient
                    id="revenueGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#2563eb"
                      stopOpacity={0.25}
                    />
                    <stop
                      offset="95%"
                      stopColor="#2563eb"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e9eef5"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  tickFormatter={(value) => `₹${value / 1000}k`}
                />

                <Tooltip
                  formatter={(value) => [
                    `₹${value.toLocaleString("en-IN")}`,
                    "Revenue",
                  ]}
                />

                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563eb"
                  strokeWidth={3}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* INVENTORY DISTRIBUTION */}

        <div className="erp-panel">

          <div className="erp-panel-header">
            <div>
              <h2>Inventory Distribution</h2>
              <p>Stock by product category</p>
            </div>
          </div>

          <div className="inventory-pie">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stockData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                >
                  {stockData.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={stockColors[index]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) => `${value}%`}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="inventory-legend">
            {stockData.map((item, index) => (
              <div className="legend-item" key={item.name}>
                <span>
                  <i style={{ background: stockColors[index] }} />
                  {item.name}
                </span>
                <strong>{item.value}%</strong>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* WAREHOUSE PERFORMANCE */}

      <div className="erp-panel warehouse-panel">

        <div className="erp-panel-header">
          <div>
            <h2>Warehouse Performance</h2>
            <p>Stock utilization across warehouse locations</p>
          </div>

          <span className="erp-period">All Warehouses</span>
        </div>

        <div className="warehouse-chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={warehouseData}
              layout="vertical"
              margin={{ left: 15, right: 20 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                horizontal={false}
              />

              <XAxis
                type="number"
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
              />

              <YAxis
                type="category"
                dataKey="name"
                width={90}
              />

              <Tooltip
                formatter={(value) => `${value}%`}
              />

              <Bar
                dataKey="stock"
                fill="#2563eb"
                radius={[0, 6, 6, 0]}
                barSize={19}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* TRANSACTIONS AND ALERTS */}

      <div className="erp-bottom-grid">

        <div className="erp-panel transaction-panel">

          <div className="erp-panel-header">
            <div>
              <h2>Recent Transactions</h2>
              <p>Latest inventory activities</p>
            </div>

            <span className="view-all-text">
              View All <ArrowRight size={15} />
            </span>
          </div>

          <div className="transaction-table-wrapper">
            <table className="transaction-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Product</th>
                  <th>Type</th>
                  <th>Quantity</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {transactions.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.product}</td>
                    <td>{item.type}</td>
                    <td>{item.quantity}</td>
                    <td>
                      <span
                        className={`transaction-status ${
                          item.status === "Completed"
                            ? "completed"
                            : item.status === "Processing"
                            ? "processing"
                            : "in-transit"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

        {/* ALERTS */}

        <div className="erp-panel alerts-panel">

          <div className="erp-panel-header">
            <div>
              <h2>Inventory Alerts</h2>
              <p>Important stock notifications</p>
            </div>

            <span className="alert-count">2 Alerts</span>
          </div>

          <div className="dashboard-alert danger-alert">
            <div className="alert-icon">
              <AlertTriangle size={19} />
            </div>

            <div>
              <strong>Low Stock Warning</strong>
              <p>HP LaserJet Pro stock is running low.</p>
              <small>10 Units Remaining</small>
            </div>
          </div>

          <div className="dashboard-alert warning-alert">
            <div className="alert-icon">
              <Package size={19} />
            </div>

            <div>
              <strong>Restock Required</strong>
              <p>Projector inventory needs replenishment.</p>
              <small>5 Units Remaining</small>
            </div>
          </div>

          <div className="dashboard-alert info-alert">
            <div className="alert-icon">
              <Truck size={19} />
            </div>

            <div>
              <strong>Shipment Update</strong>
              <p>Shipment SH005 is expected to arrive today.</p>
              <small>Ahmedabad Warehouse</small>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
