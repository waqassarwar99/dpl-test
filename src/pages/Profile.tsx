import { useAuthStore } from "../store/authStore";
import {
  Mail,
  User as UserIcon,
  Calendar,
  MapPin,
  Phone,
  Shield,
} from "lucide-react";

const Profile = () => {
  const user = useAuthStore((state) => state.user);

  if (!user) return null;

  const profileItems = [
    { icon: <Mail size={20} />, label: "Email", value: user.email },
    { icon: <UserIcon size={20} />, label: "Username", value: user.username },
    {
      icon: <Shield size={20} />,
      label: "Account Type",
      value: "Premium User",
    },
    {
      icon: <Calendar size={20} />,
      label: "Member Since",
      value: "January 2024",
    },
    { icon: <MapPin size={20} />, label: "Location", value: "New York, USA" },
    { icon: <Phone size={20} />, label: "Phone", value: "+1 (555) 000-0000" },
  ];

  return (
    <div className="space-y-6 md:space-y-8 max-w-4xl mx-auto px-1 md:px-0">
      <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>

      <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="h-24 md:h-32 bg-gradient-to-r from-blue-600 to-indigo-700"></div>
        <div className="px-4 md:px-8 pb-8">
          <div className="relative -mt-12 md:-mt-16 mb-6">
            <img
              src={user.image}
              alt={user.firstName}
              className="w-24 h-24 md:w-32 md:h-32 rounded-2xl md:rounded-3xl border-4 border-white shadow-lg bg-white"
            />
          </div>

          <div className="space-y-1 mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-sm md:text-base text-gray-500 font-medium">
              Software Developer at Tech Innovations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {profileItems.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center p-3 md:p-4 bg-gray-50 rounded-xl md:rounded-2xl border border-gray-100 transition-hover hover:border-blue-200"
              >
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 mr-3 md:mr-4">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] md:text-xs text-gray-500 font-medium uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="text-sm md:text-base font-semibold text-gray-800">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
