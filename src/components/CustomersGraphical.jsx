import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { mes: "Jun", clientes: 12 },
  { mes: "Jul", clientes: 19 },
  { mes: "Ago", clientes: 25 },
  { mes: "Set", clientes: 31 },
  { mes: "Out", clientes: 29 },
  { mes: "Nov", clientes: 38 },
];

const CustomersGraphical = () => {
  return (
    <div className="flex-1 max-h-[300px] bg-white dark:bg-gray-800 rounded-2xl shadow-md dark:shadow-gray-900/30 p-2 border border-pink-600/10 dark:border-pink-500/20">
      <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-100 mb-4 flex items-center gap-2">
        <span className="inline-block w-2 h-2 bg-black dark:bg-white rounded-full"></span>
        Crescimento de clientes
      </h2>

      <div className="w-full h-50">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 20, bottom: 0, left: -10 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="mes" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255,255,255,0.9)",
                borderRadius: "10px",
                border: "1px solid #ddd",
              }}
              labelStyle={{ color: "#374151" }}
            />
            <Line
              type="monotone"
              dataKey="clientes"
              stroke="#808888"
              strokeWidth={3}
              dot={{ r: 5, fill: "#6366f1", strokeWidth: 2, stroke: "#fff" }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CustomersGraphical;
