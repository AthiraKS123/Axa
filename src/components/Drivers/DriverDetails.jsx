// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axiosInstance from "../../api/axiosInstance";

// const DriverDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [driver, setDriver] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchDriver = async () => {
//       try {
//         const response = await axiosInstance.get(`/admin/drivers/${id}/`);
//         setDriver(response.data);
//       } catch (err) {
//         console.error(err);
//         setError("Failed to load driver details");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDriver();
//   }, [id]);

//   if (loading)
//     return <div className="text-center mt-10 text-gray-500">Loading driver...</div>;

//   if (error)
//     return <div className="text-center mt-10 text-red-500">{error}</div>;

//   if (!driver) return null;

//   return (
//     <div className="max-w-5xl mx-auto p-6 space-y-6">

//       {/* Header Card */}
//       <div className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-6">
//         <img
//           src={driver.profile_picture}
//           alt={driver.driver_name}
//           className="w-28 h-28 rounded-full object-cover border"
//         />

//         <div className="flex-1">
//           <h1 className="text-2xl font-semibold text-gray-800">
//             {driver.driver_name}
//           </h1>
//           <p className="text-sm text-gray-500">{driver.user_email}</p>

//           <span
//             className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold
//               ${
//                 driver.status === "PENDING"
//                   ? "bg-yellow-100 text-yellow-700"
//                   : "bg-green-100 text-green-700"
//               }`}
//           >
//             {driver.status}
//           </span>
//         </div>
//       </div>

//       {/* Personal Info */}
//       <Section title="Personal Information">
//         <InfoGrid>
//           <Info label="Driver ID" value={driver.driver_id} />
//           <Info label="Phone" value={driver.phone_number} />
//           <Info label="Area" value={driver.area} />
//           <Info
//             label="Created At"
//             value={new Date(driver.created_at).toLocaleString()}
//           />
//           <Info
//             label="Address"
//             value={driver.permanent_address}
//             full
//           />
//         </InfoGrid>
//       </Section>

//       {/* Vehicle Info */}
//       <Section title="Vehicle Information">
//         <InfoGrid>
//           <Info label="Vehicle Number" value={driver.vehicle_number} />
//           <Info label="Vehicle Model" value={driver.vehicle_model} />
//           <Info label="Vehicle Owner" value={driver.vehicle_owner} />
//         </InfoGrid>
//       </Section>

//       {/* Bank Info */}
//       <Section title="Bank Details">
//         <InfoGrid>
//           <Info label="Account Number" value={driver.account_number} />
//           <Info label="Bank Name" value={driver.bank_name} />
//           <Info label="Branch" value={driver.branch_name} />
//           <Info label="IFSC Code" value={driver.ifsc_code} />
//         </InfoGrid>
//       </Section>

//       {/* Documents */}
//       <Section title="Documents">
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//           <DocCard title="Driving License" src={driver.driving_license} />
//           <DocCard title="Aadhar Card" src={driver.aadhar_card} />
//           <DocCard title="Vehicle RC" src={driver.vehicle_rc} />
//         </div>
//       </Section>

//       {/* Back Button */}
//       <div className="flex justify-end">
//         <button
//           onClick={() => navigate(-1)}
//           className="px-6 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm font-medium"
//         >
//           Back
//         </button>
//       </div>
//     </div>
//   );
// };

// export default DriverDetails;

// /* ---------- UI COMPONENTS ---------- */

// const Section = ({ title, children }) => (
//   <div className="bg-white rounded-2xl shadow-sm p-6">
//     <h2 className="text-sm font-semibold text-gray-800 mb-4">{title}</h2>
//     {children}
//   </div>
// );

// const InfoGrid = ({ children }) => (
//   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
//     {children}
//   </div>
// );

// const Info = ({ label, value, full }) => (
//   <div className={full ? "sm:col-span-2" : ""}>
//     <p className="text-xs text-gray-500">{label}</p>
//     <p className="font-medium text-gray-800">{value || "-"}</p>
//   </div>
// );

// const DocCard = ({ title, src }) => (
//   <div className="border rounded-xl p-3 hover:shadow-md transition">
//     <p className="text-xs text-gray-500 mb-2">{title}</p>
//     <img
//       src={src}
//       alt={title}
//       className="w-full h-40 object-cover rounded-lg border"
//     />
//   </div>
// );
















import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";
import { updateDriver, deleteDriver } from "../../api/DriversApi";
import Swal from "sweetalert2";

const DriverDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const isEdit = location.pathname.includes("edit");

  const [driver, setDriver] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDriver = async () => {
      try {
        const res = await axiosInstance.get(`/admin/drivers/${id}/`);
        setDriver(res.data);
        setFormData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDriver();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      await updateDriver(id, formData);

      Swal.fire({
        icon: "success",
        title: "Updated!",
        text: "Driver updated successfully",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate(`/drivers/${id}`);
    } catch (err) {
      console.error(err);

      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to update driver",
      });
    }
  };

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Delete Driver?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteDriver(id);

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/drivers");
    } catch (err) {
      console.error(err);

      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to delete driver",
      });
    }
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (!driver) return null;

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* TITLE */}
      <h1 className="text-center font-semibold text-blue-600 mb-6">
        Driver Details - {driver.driver_name}
      </h1>

      <div className="bg-gray-50 rounded-xl p-6">

        {/* DRIVER DETAILS */}
        <Section title="Driver Details">
          <Grid>

            <Field
              label="Driver Name"
              name="driver_name"
              value={formData.driver_name}
              editable={isEdit}
              onChange={handleChange}
            />

            <Field
              label="Driver ID"
              value={`#${driver.driver_id}`}
            />

            <Field
              label="Phone Number"
              name="phone_number"
              value={formData.phone_number}
              editable={isEdit}
              onChange={handleChange}
            />

            <Field
              label="Driving Licence Number"
              name="driving_licence_number"
              value={formData.driving_licence_number}
              editable={isEdit}
              onChange={handleChange}
            />

            <Field
              label="Permanent Address"
              name="permanent_address"
              value={formData.permanent_address}
              editable={isEdit}
              onChange={handleChange}
            />

            <Field
              label="Area"
              name="area"
              value={formData.area}
              editable={isEdit}
              onChange={handleChange}
            />

          </Grid>
        </Section>

        {/* VEHICLE DETAILS */}
        <Section title="Vehicle Details">
          <Grid>

            <Field
              label="Vehicle Number"
              name="vehicle_number"
              value={formData.vehicle_number}
              editable={isEdit}
              onChange={handleChange}
            />

            <Field
              label="Vehicle Model"
              name="vehicle_model"
              value={formData.vehicle_model}
              editable={isEdit}
              onChange={handleChange}
            />

            <Field
              label="Vehicle Owner"
              name="vehicle_owner"
              value={formData.vehicle_owner}
              editable={isEdit}
              onChange={handleChange}
            />

          </Grid>
        </Section>

        {/* BANK DETAILS */}
        <Section title="Bank Details">
          <Grid>

            <Field
              label="Account Number"
              name="account_number"
              value={formData.account_number}
              editable={isEdit}
              onChange={handleChange}
            />

            <Field
              label="Bank Name"
              name="bank_name"
              value={formData.bank_name}
              editable={isEdit}
              onChange={handleChange}
            />

            <Field
              label="Branch Name"
              name="branch_name"
              value={formData.branch_name}
              editable={isEdit}
              onChange={handleChange}
            />

            <Field
              label="IFSC Code"
              name="ifsc_code"
              value={formData.ifsc_code}
              editable={isEdit}
              onChange={handleChange}
            />

          </Grid>
        </Section>

        {/* DOCUMENTS */}
        <Section title="Documents Uploaded">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

            {driver.profile_picture && (
              <DocButtons label="Profile Picture" file={driver.profile_picture} />
            )}

            {driver.driving_license && (
              <DocButtons label="Driving License" file={driver.driving_license} />
            )}

            {driver.aadhar_card && (
              <DocButtons label="Aadhar Card" file={driver.aadhar_card} />
            )}

            {driver.vehicle_rc && (
              <DocButtons label="Vehicle RC" file={driver.vehicle_rc} />
            )}

          </div>
        </Section>

        {/* ACTION BUTTONS */}
        <div className="mt-8 flex justify-center gap-4">

          {isEdit ? (
            <button
              onClick={handleUpdate}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-2 rounded-full"
            >
              Save
            </button>
          ) : (
            <button
              onClick={() => navigate(`/drivers/${id}/edit`)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-2 rounded-full"
            >
              Edit
            </button>
          )}

          <button
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-2 rounded-full"
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  );
};

export default DriverDetails;

/* ---------- UI COMPONENTS ---------- */

const Section = ({ title, children }) => (
  <div className="mb-6">
    <h2 className="text-sm font-semibold text-gray-700 mb-3">{title}</h2>
    {children}
  </div>
);

const Grid = ({ children }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {children}
  </div>
);

const Field = ({ label, name, value, editable, onChange }) => (
  <div>
    <p className="text-xs text-gray-500 mb-1">{label}</p>

    {editable ? (
      <input
        name={name}
        value={value || ""}
        onChange={onChange}
        className="border border-gray-200 rounded-lg px-3 py-2 bg-white text-sm w-full"
      />
    ) : (
      <div className="border border-gray-200 rounded-lg px-3 py-2 bg-white text-sm">
        {value || "-"}
      </div>
    )}
  </div>
);

const DocButtons = ({ label, file }) => (
  <div>
    <p className="text-xs text-gray-500 mb-1">{label}</p>

    <div className="flex gap-2">
      <a
        href={file}
        target="_blank"
        rel="noreferrer"
        className="border border-blue-500 text-blue-500 px-4 py-1 rounded-full text-xs"
      >
        View
      </a>

      <a
        href={file}
        download
        className="border border-blue-500 text-blue-500 px-4 py-1 rounded-full text-xs"
      >
        Download
      </a>
    </div>
  </div>
);