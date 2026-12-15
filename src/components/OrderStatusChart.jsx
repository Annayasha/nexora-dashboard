import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = {
  Completed: "#43B58B",
  Processing: "#A77AC8",
  Pending: "#D6A64D",
  Cancelled: "#E47779",
};

export default function OrderStatusChart({ orders, darkMode }) {
  const statuses = ["Completed", "Processing", "Pending", "Cancelled"];

  const data = statuses.map((status) => ({
    name: status,
    value: orders.filter((order) => order.status === status).length,
  }));

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="chart-card status-card">
      <div className="chart-header">
        <div>
          <h3>Order Status</h3>
          <p>Distribution of your orders</p>
        </div>
        <span className="live-label">
          <span /> Live
        </span>
      </div>

      <div className="status-chart">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={66}
              outerRadius={94}
              paddingAngle={4}
              stroke="none"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={COLORS[entry.name]} />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                background: darkMode ? "#302431" : "#FFFFFF",
                border: "1px solid #EFDCE4",
                borderRadius: "10px",
                color: darkMode ? "#FFF5F5" : "#54243F",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="donut-center">
          <strong>{total}</strong>
          <span>Total Orders</span>
        </div>
      </div>

      <div className="status-legend">
        {data.map((item) => (
          <div className="status-legend-item" key={item.name}>
            <span>
              <i style={{ background: COLORS[item.name] }} />
              {item.name}
            </span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}