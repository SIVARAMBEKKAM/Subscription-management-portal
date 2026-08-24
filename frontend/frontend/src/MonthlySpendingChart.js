import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
function MonthlySpendingChart({ data = [] }) {
  if (!data || data.length === 0) {
    return <h3>No Data Available</h3>;
  }

  const xKey = data[0].year ? "year" : "month";

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} key={xKey}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="amount"
          stroke="#6C63FF"
          strokeWidth={3}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
export default MonthlySpendingChart;