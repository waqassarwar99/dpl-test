import { NavLink } from "react-router-dom";
import { LayoutDashboard, Package, User, LogOut, X } from "lucide-react";
import { useAuthStore } from "../store/authStore";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const logout = useAuthStore((state) => state.logout);

  const navItems = [
    { to: "/", icon: <LayoutDashboard size={20} />, label: "Dashboard" },
    { to: "/products", icon: <Package size={20} />, label: "Products" },
    { to: "/profile", icon: <User size={20} />, label: "Profile" },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <div
        className={`w-64 h-screen bg-gray-900 text-white flex flex-col fixed left-0 top-0 z-50 transition-transform duration-300 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-6 text-2xl font-bold border-b border-gray-800 flex items-center justify-between text-white">
          <span>ProductDash</span>
          <button
            onClick={onClose}
            className="lg:hidden p-1 hover:bg-gray-800 rounded-lg text-white"
          >
            <X size={20} className="text-white" />
          </button>
        </div>
        <nav className="flex-1 mt-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => {
                if (window.innerWidth < 1024) onClose();
              }}
              className={({ isActive }) =>
                `flex items-center px-6 py-3 transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              <span className="mr-3">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          onClick={() => {
            logout();
            onClose();
          }}
          className="flex items-center px-6 py-4 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors border-t border-gray-800"
        >
          <LogOut size={20} className="mr-3" />
          Logout
        </button>
      </div>
    </>
  );
};

export default Sidebar;
