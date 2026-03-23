import { NavLink } from "react-router-dom";
import {
  Home,
  ShoppingBag,
  Users,
  Truck,
  BarChart2,
  Bell,
  Settings,
  PackagePlus,
  FolderPlus,
} from "lucide-react";
import { Map as MapIcon } from "lucide-react";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition
     ${
       isActive
         ? "bg-blue-100 text-blue-600 font-medium"
         : "text-gray-600 hover:bg-gray-100"
     }`;

  return (
    <aside className="w-64 h-screen bg-white flex flex-col overflow-y-auto">
      {" "}
      {/* Logo */}
      <div className="px-6 py-5 text-xl font-bold text-blue-600">
        Admin Panel
      </div>
      {/* Menu */}
      <nav className=" px-3 space-y-1">
        <NavLink to="/dashboard" className={linkClass}>
          <Home size={18} />
          Dashboard
        </NavLink>

        {/* Orders */}
        <div className="mt-4">
          <p className="px-4 text-xs text-gray-400 uppercase mb-1">Orders</p>
          <NavLink to="/orders/upcoming" className={linkClass}>
            <ShoppingBag size={18} />
            Upcoming Orders
          </NavLink>
          <NavLink to="/orders/completed" className={linkClass}>
            <ShoppingBag size={18} />
            Completed Orders
          </NavLink>
        </div>

        {/* Store*/}
        <div className="mt-4">
          <p className="px-4 text-xs text-gray-400 uppercase mb-1">Store</p>
          <NavLink to="/add-product" className={linkClass}>
            <PackagePlus size={18} />
            Add Product
          </NavLink>
          <NavLink to="/add-category" className={linkClass}>
            <FolderPlus size={18} />
            Add Category
          </NavLink>
          <NavLink to="/addons" className={linkClass}>
            <PackagePlus size={18} />
            Addons
          </NavLink>
          <NavLink to="/watercan" className={linkClass}>
            <PackagePlus size={18} />
            Watercans
          </NavLink>
        </div>

        {/* Customers */}
        <div className="mt-4">
          <p className="px-4 text-xs text-gray-400 uppercase mb-1">Customers</p>
          <NavLink to="/customers/pending" className={linkClass}>
            <Users size={18} />
            Pending Requests
          </NavLink>
          <NavLink to="/customers/approved" className={linkClass}>
            <Users size={18} />
            Approved Customers
          </NavLink>
          <NavLink to="/customers/rejected" className={linkClass}>
            <Users size={18} />
            Rejected Customers
          </NavLink>
        </div>

        {/* Drivers */}
        {/* Drivers */}
        <div className="mt-4">
          <p className="px-4 text-xs text-gray-400 uppercase mb-1">Drivers</p>

          <div className="ml-4 space-y-1">
            <NavLink to="/drivers" className={linkClass}>
              <Truck size={18} />
              All Drivers
            </NavLink>

            <NavLink to="/drivers/create" className={linkClass}>
              <Truck size={18} />
              Create New Driver
            </NavLink>
          </div>
        </div>
       {/* Map Section */}
<div className="mt-4">
  <p className="px-4 text-xs text-gray-400 uppercase mb-1">Map</p>

  <div className="ml-4 space-y-1">
    <NavLink to="/map" className={linkClass}>
      <MapIcon size={18} />
      Create Zone
    </NavLink>

    <NavLink to="/zones" className={linkClass}>
      <MapIcon size={18} />
      All Zones
    </NavLink>
  </div>
</div>

        {/* Reports */}
        <div className="mt-4">
          <p className="px-4 text-xs text-gray-400 uppercase mb-1">Reports</p>
          <NavLink to="/reports/attendance" className={linkClass}>
            <BarChart2 size={18} />
            Attendance Reports
          </NavLink>
          <NavLink to="/reports/transactions" className={linkClass}>
            <BarChart2 size={18} />
            Transactions Report
          </NavLink>
        </div>
      </nav>
      {/* Bottom */}
      <div className="px-3 pb-4 space-y-1">
        <NavLink to="/notifications" className={linkClass}>
          <Bell size={18} />
          Notifications
        </NavLink>
        <NavLink to="/profile" className={linkClass}>
          <Settings size={18} />
          Profile
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
