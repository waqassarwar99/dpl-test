import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";
import { Search, ChevronLeft, ChevronRight, Loader2, Star } from "lucide-react";

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  rating: number;
  category: string;
}

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [skip, setSkip] = useState(0);
  const [total, setTotal] = useState(0);
  const limit = 8;

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const url = search
        ? `/products/search?q=${search}&limit=${limit}&skip=${skip}`
        : `/products?limit=${limit}&skip=${skip}`;
      const response = await api.get(url);
      setProducts(response.data.products);
      setTotal(response.data.total);
    } catch (error) {
      console.error("Failed to fetch products", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchProducts();
    }, 600);
    return () => clearTimeout(timeoutId);
  }, [search, skip]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setSkip(0);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>
        <div className="relative w-full sm:w-80 md:w-96">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-900"
            value={search}
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <Loader2 className="animate-spin text-blue-600" size={48} />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
              >
                <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 mb-4">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="font-semibold text-gray-800 truncate">
                    {product.title}
                  </h3>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-lg font-bold text-gray-900">
                      ${product.price}
                    </span>
                    <div className="flex items-center text-yellow-500 text-sm">
                      <Star size={14} fill="currentColor" />
                      <span className="ml-1 font-medium">{product.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-gray-200 pt-6">
            <p className="text-sm text-gray-500 font-medium">
              Showing {skip + 1} to {Math.min(skip + limit, total)} of {total}{" "}
              products
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setSkip((prev) => Math.max(0, prev - limit))}
                disabled={skip === 0}
                className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setSkip((prev) => prev + limit)}
                disabled={skip + limit >= total}
                className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Products;
