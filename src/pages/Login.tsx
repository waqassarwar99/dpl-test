import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import { useAuthStore } from "../store/authStore";
import { Lock, User as UserIcon, Loader2 } from "lucide-react";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.post("/auth/login", {
        username,
        password,
      });

      const { accessToken, ...user } = response.data;
      login(user, accessToken);
      navigate("/");
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Failed to login. Please check your credentials.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-900">
      {/* Left Side: Branding/Image */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 bg-linear-to-br from-blue-600 to-indigo-800 text-white">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">ProductDash</h1>
          <p className="mt-4 text-lg text-blue-100 max-w-md">
            Manage your products with ease. Track prices, analyze trends, and
            grow your business with our advanced dashboard.
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
            <p className="text-blue-50 italic">
              "The best product management tool we've ever used. Simple,
              powerful, and intuitive."
            </p>
            <div className="mt-4 flex items-center">
              <div className="w-10 h-10 rounded-full bg-blue-400"></div>
              <div className="ml-3">
                <p className="font-semibold text-sm">Sarah Jenkins</p>
                <p className="text-xs text-blue-200">
                  Product Manager, TechCorp
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm text-blue-200">
            &copy; 2024 ProductDash. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12">
        <div className="w-full max-w-md space-y-8">
          <div>
            <div className="lg:hidden mb-8">
              <h1 className="text-3xl font-bold text-white tracking-tight">
                ProductDash
              </h1>
            </div>
            <h2 className="text-3xl font-extrabold text-white">Welcome Back</h2>
            <p className="mt-2 text-sm text-gray-400">
              Please enter your details to sign in
            </p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <UserIcon size={18} />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-700 rounded-xl bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all sm:text-sm"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Lock size={18} />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-700 rounded-xl bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all sm:text-sm"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {error && (
              <div className="text-red-500 text-sm text-center bg-red-100/10 py-2 rounded-lg border border-red-500/20">
                {error}
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  "Sign in to your account"
                )}
              </button>
            </div>
          </form>

          <div className="text-center">
            <p className="text-xs text-gray-500 bg-gray-800/50 py-2 rounded-lg inline-block px-4">
              Hint: use <span className="text-blue-400 font-mono">emilys</span>{" "}
              / <span className="text-blue-400 font-mono">emilyspass</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
