import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";


const DashboardLayout = ({ children }) => {
  return (
    <div className="flex h-screen">
      {/* <Sidebar /> */}

      <div className="flex-1 flex flex-col">
        {/* <Header /> */}
        <main className="flex-1 bg-gray-50 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
