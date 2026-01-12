// import Sidebar from "../Sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar/Sidebar";

const AdminLayout = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar/>

      {/* Right Content */}
      <main className="flex-1 overflow-y-auto p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
