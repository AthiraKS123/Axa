import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

const DriverDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [driver, setDriver] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDriver = async () => {
      try {
        const response = await axiosInstance.get(`/admin/drivers/${id}/`);
        setDriver(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load driver details");
      } finally {
        setLoading(false);
      }
    };

    fetchDriver();
  }, [id]);

  if (loading)
    return <div className="text-center mt-10 text-gray-500">Loading driver...</div>;

  if (error)
    return <div className="text-center mt-10 text-red-500">{error}</div>;

  if (!driver) return null;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">

      {/* Header Card */}
      <div className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-6">
        <img
          src={driver.profile_picture}
          alt={driver.driver_name}
          className="w-28 h-28 rounded-full object-cover border"
        />

        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-gray-800">
            {driver.driver_name}
          </h1>
          <p className="text-sm text-gray-500">{driver.user_email}</p>

          <span
            className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold
              ${
                driver.status === "PENDING"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-green-100 text-green-700"
              }`}
          >
            {driver.status}
          </span>
        </div>
      </div>

      {/* Personal Info */}
      <Section title="Personal Information">
        <InfoGrid>
          <Info label="Driver ID" value={driver.driver_id} />
          <Info label="Phone" value={driver.phone_number} />
          <Info label="Area" value={driver.area} />
          <Info
            label="Created At"
            value={new Date(driver.created_at).toLocaleString()}
          />
          <Info
            label="Address"
            value={driver.permanent_address}
            full
          />
        </InfoGrid>
      </Section>

      {/* Vehicle Info */}
      <Section title="Vehicle Information">
        <InfoGrid>
          <Info label="Vehicle Number" value={driver.vehicle_number} />
          <Info label="Vehicle Model" value={driver.vehicle_model} />
          <Info label="Vehicle Owner" value={driver.vehicle_owner} />
        </InfoGrid>
      </Section>

      {/* Bank Info */}
      <Section title="Bank Details">
        <InfoGrid>
          <Info label="Account Number" value={driver.account_number} />
          <Info label="Bank Name" value={driver.bank_name} />
          <Info label="Branch" value={driver.branch_name} />
          <Info label="IFSC Code" value={driver.ifsc_code} />
        </InfoGrid>
      </Section>

      {/* Documents */}
      <Section title="Documents">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <DocCard title="Driving License" src={driver.driving_license} />
          <DocCard title="Aadhar Card" src={driver.aadhar_card} />
          <DocCard title="Vehicle RC" src={driver.vehicle_rc} />
        </div>
      </Section>

      {/* Back Button */}
      <div className="flex justify-end">
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm font-medium"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default DriverDetails;

/* ---------- UI COMPONENTS ---------- */

const Section = ({ title, children }) => (
  <div className="bg-white rounded-2xl shadow-sm p-6">
    <h2 className="text-sm font-semibold text-gray-800 mb-4">{title}</h2>
    {children}
  </div>
);

const InfoGrid = ({ children }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
    {children}
  </div>
);

const Info = ({ label, value, full }) => (
  <div className={full ? "sm:col-span-2" : ""}>
    <p className="text-xs text-gray-500">{label}</p>
    <p className="font-medium text-gray-800">{value || "-"}</p>
  </div>
);

const DocCard = ({ title, src }) => (
  <div className="border rounded-xl p-3 hover:shadow-md transition">
    <p className="text-xs text-gray-500 mb-2">{title}</p>
    <img
      src={src}
      alt={title}
      className="w-full h-40 object-cover rounded-lg border"
    />
  </div>
);
