import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", exports: 120 },
  { month: "Feb", exports: 180 },
  { month: "Mar", exports: 150 },
  { month: "Apr", exports: 240 },
  { month: "May", exports: 300 },
  { month: "Jun", exports: 280 },
];

function AnalyticsChart() {
  return (
    <div className="dashboard-card chart-card">
      <h3>📈 Export Growth</h3>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

          <XAxis dataKey="month" stroke="#94a3b8" />

          <YAxis stroke="#94a3b8" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="exports"
            stroke="#2563eb"
            strokeWidth={4}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AnalyticsChart;