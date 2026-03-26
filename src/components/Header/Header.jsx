import { Bell, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate

const Header = () => {
  const navigate = useNavigate(); // ✅ Hook for programmatic navigation

  // Function to go to Profile page
  const goToProfile = () => {
    navigate("/profile"); // Change this if your route is different
  };

  return (
    <header className="h-16 bg-white flex items-center justify-between px-6 shadow-sm">
      {/* Left (optional title / breadcrumb) */}
      <div className="text-sm text-gray-500"></div>

      {/* Right icons */}
      <div className="flex items-center gap-5">
        {/* Notifications */}
        <button className="relative p-2 rounded-full hover:bg-gray-100">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* Settings (optional) */}
        <button className="p-2 rounded-full hover:bg-gray-100">
          <Settings size={20} className="text-gray-600" />
        </button>

        {/* Profile */}
        <button
          onClick={goToProfile} // ✅ Add onClick to navigate
          className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100"
        >
          <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-semibold">
            A
          </div>
        </button>
      </div>
    </header>
  );
};

export default Header;
