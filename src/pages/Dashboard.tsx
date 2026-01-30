import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import api from "../utils/api";
import { Loader2, TrendingUp, Package, DollarSign, Users } from "lucide-react";

interface Product {
  id: number;
  title: string;
  price: number;
}

const Dashboard = () => {
  const [data, setData] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/products?limit=10");
        setData(response.data.products);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (isLoading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <div className="bg-white px-4 py-2 rounded-lg shadow-sm flex items-center text-blue-600 border border-blue-100 self-start sm:self-auto">
          <TrendingUp size={20} className="mr-2" />
          <span className="font-semibold">Top Products Analysis</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="bg-blue-600 p-6 rounded-2xl text-white shadow-lg flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm">Total Products</p>
            <span className="text-3xl font-bold">194</span>
          </div>
          <div className="bg-white/20 p-3 rounded-xl">
            <Package size={28} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Avg. Price</p>
            <span className="text-3xl font-bold text-gray-800">$45.32</span>
          </div>
          <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
            <DollarSign size={28} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sm:col-span-2 md:col-span-1 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Active Users</p>
            <span className="text-3xl font-bold text-gray-800">1.2k</span>
          </div>
          <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
            <Users size={28} />
          </div>
        </div>
      </div>

      <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-700 mb-6">
          Product Prices (USD)
        </h2>
        <div className="h-[500px] md:h-[600px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 30, left: 0, bottom: 80 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="title"
                tick={{ fontSize: 10 }}
                interval={0}
                angle={0}
                textAnchor="end"
                height={10}
                tickFormatter={(value) =>
                  value.length > 15 ? `${value.substring(0, 15)}...` : value
                }
              />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  fontSize: "12px",
                }}
                formatter={(value: any) => [`$${value}`, "Price"]}
                labelStyle={{ fontWeight: "bold", color: "#1f2937" }}
              />
              <Bar
                dataKey="price"
                fill="#3b82f6"
                radius={[4, 4, 0, 0]}
                name="Price ($)"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
