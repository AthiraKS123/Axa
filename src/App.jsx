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
import EditDriver from "./components/Drivers/EditDrivers";
import AddProduct from "./components/Store/AddProduct";
import AddCategory from "./components/Store/AddCategory";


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
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/drivers" element={<AllDrivers />} />
        <Route path="/drivers/create" element={<CreateNewDriver />} />
        <Route path="/drivers/:id" element={<DriverDetails />} />
        <Route path="/drivers/:id/edit" element={<CreateNewDriver />} />
        <Route path="/add-product" element={<AddProduct/>}/>
        <Route path="/add-category" element={<AddCategory/>}/>
        {/* <Route path="/customers/pending" element={<PendingCustomers />} />
        <Route path="/customers/approved" element={<ApprovedCustomers />} /> */}
      </Route>

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;