import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/api";
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  ShieldCheck,
  Truck,
  Loader2,
} from "lucide-react";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  images: string[];
}

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
        setActiveImage(response.data.images[0]);
      } catch (error) {
        console.error("Failed to fetch product details", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  if (!product) return <div>Product not found</div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-white hover:text-blue-600 transition-colors group"
      >
        <ArrowLeft
          size={20}
          className="mr-2  group-hover:-translate-x-1 transition-transform"
        />
        Back to Products
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 bg-white p-4 md:p-8 rounded-2xl md:rounded-3xl shadow-sm border border-gray-100">
        <div className="space-y-4">
          <div className="aspect-square rounded-xl md:rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
            <img
              src={activeImage}
              alt={product.title}
              className="w-full h-full object-contain p-4"
            />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`w-16 h-16 md:w-20 md:h-20 rounded-lg md:rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                  activeImage === img
                    ? "border-blue-600"
                    : "border-transparent hover:border-gray-200"
                }`}
              >
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs md:text-sm font-semibold text-blue-600 uppercase tracking-wider">
              {product.brand} • {product.category}
            </span>
            <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
              {product.title}
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center text-yellow-500">
                <Star size={18} fill="currentColor" />
                <span className="ml-1 font-bold text-gray-700">
                  {product.rating}
                </span>
              </div>
              <span className="text-gray-300">|</span>
              <span className="text-green-600 font-medium text-sm md:text-base">
                {product.stock} in stock
              </span>
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed text-base md:text-lg">
            {product.description}
          </p>

          <div className="text-3xl md:text-4xl font-bold text-gray-900">
            ${product.price}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center p-4 bg-gray-50 rounded-xl md:rounded-2xl border border-gray-100">
              <Truck className="text-blue-600 mr-3 shrink-0" size={24} />
              <div>
                <p className="text-[10px] md:text-xs text-gray-500">
                  Free Delivery
                </p>
                <p className="text-xs md:text-sm font-semibold text-gray-500">
                  Ordered by 8 PM
                </p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-gray-50 rounded-xl md:rounded-2xl border border-gray-100">
              <ShieldCheck
                className="text-blue-600 mr-3 shrink-0"
                size={24}
              />
              <div>
                <p className="text-[10px] md:text-xs text-gray-500">
                  2 Year Warranty
                </p>
                <p className="text-xs md:text-sm font-semibold text-gray-500">
                  Standard Protection
                </p>
              </div>
            </div>
          </div>

          <button className="w-full py-3 md:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl md:rounded-2xl font-bold text-base md:text-lg shadow-lg shadow-blue-200 transition-all flex items-center justify-center">
            <ShoppingCart className="mr-2" size={20} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
