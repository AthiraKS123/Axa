import { Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from "./components/AdminLogin";
import AdminRegister from "./components/AdminRegister";
import Dashboard from "./components/Dashboard/Dashboard";
import AllDrivers from "./components/Drivers/AllDrivers";
// import CreateDriver from "./components/Drivers/CreateDriver";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/AdminLayout";
import CreateNewDriver from "./components/Drivers/CreateNewDriver";
import DriverDetails from "./components/Drivers/DriverDetails";
// import EditDriver from "./components/Drivers/EditDrivers";
import PendingCustomers from "./components/Customers/PendingRequests";
import ApprovedCustomers from "./components/Customers/ApprovedCustomers";
import UpcomingOrders from "./components/Orders/UpcomingOrders";
import AddProduct from "./components/Store/AllProducts";
import AddCategory from "./components/Store/AddCategory";
import ViewUpcomingOrders from "./components/Orders/ViewUpcomingOrders";
import ViewProductModal from "./components/Store/ViewProductModal";
import AllProducts from "./components/Store/AllProducts";
import RejectedCustomers from "./components/Customers/RejectedCustomers";
import Profile from "./components/Profile.jsx/Profile";
import Addons from "./components/Store/Addons";
import AllWatercans from "./components/Store/AllWatercans";
import Map from "./components/Map/Map";
import AllZones from "./components/Map/AllZones";
import OrderDetails from "./components/Orders/OrderDetails";
import Zone from "./components/Orders/Zone";
import ZoneView from "./components/Orders/ZoneView";
import PrivacyPolicy from "./components/PrivacyPolicy";
import LeaveManagement from "./components/Reports/LeaveManagement";
import CompletedOrders from "./components/Orders/CompletedOrders";
import CompletedOrderDetails from "./components/Orders/CompletedOrderDetails";
import TransactionsReport from "./components/Reports/TransactionsReport";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<AdminLogin />} />
      <Route path="/register" element={<AdminRegister />} />

      <Route
        element={
          // <ProtectedRoute>
          <AdminLayout />
          // </ProtectedRoute>
        }
      >
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/drivers" element={<AllDrivers />} />
        <Route path="/drivers/create" element={<CreateNewDriver />} />
        <Route path="/drivers/:id" element={<DriverDetails />} />
        <Route path="/drivers/:id/edit" element={<CreateNewDriver />} />
        <Route path="/map" element={<Map />} />
        <Route path="/zones" element={<AllZones />} />

        <Route path="/customers/pending" element={<PendingCustomers />} />
        <Route path="/customers/approved" element={<ApprovedCustomers />} />
        <Route path="/customers/rejected" element={<RejectedCustomers />} />
        <Route path="/orders/upcoming" element={<UpcomingOrders />} />
        <Route path="/upcoming-orders/:id" element={<OrderDetails />} />
        <Route
          path="/upcoming-orders/:orderId"
          element={<ViewUpcomingOrders />}
        />
        <Route
          path="/orders/completed/:id"
          element={<CompletedOrderDetails />}
        />
        <Route path="/orders/completed" element={<CompletedOrders />} />
        <Route path="/orders/zones" element={<Zone />} />
        <Route path="/orders/zones/:id" element={<ZoneView />} />
        {/* 
        <Route path="/add-product" element={<AllProducts/>}/>
        <Route path="/products" element={<ViewProductModal />} /> */}
        <Route path="/add-product" element={<AllProducts />} />
        <Route path="/products/:productId" element={<ViewProductModal />} />
        <Route path="/add-category" element={<AddCategory />} />
        <Route path="/addons" element={<Addons />} />
        <Route path="/watercan" element={<AllWatercans />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/reports/leave-management" element={<LeaveManagement />} />
        <Route path="/reports/transactions" element={<TransactionsReport />} />
        {/* <Route path="/watercan/create" element={<CreateWatercan />} /> */}

        {/* <Route path="/customers/pending" element={<PendingCustomers />} />
        <Route path="/customers/approved" element={<ApprovedCustomers />} /> */}
      </Route>

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;
