import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";
import { updateDriver } from "../../api/DriversApi";

const EditDriver = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    driver_name: "",
    phone_number: "",
    permanent_address: "",
    area: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDriver = async () => {
      try {
        const res = await axiosInstance.get(`/admin/drivers/${id}/`);
        setFormData({
          driver_name: res.data.driver_name || "",
          phone_number: res.data.phone_number || "",
          permanent_address: res.data.permanent_address || "",
          area: res.data.area || "",
        });
      } catch (err) {
        setError("Failed to load driver");
      } finally {
        setLoading(false);
      }
    };

    fetchDriver();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateDriver(id, formData);
      navigate(-1); // back to list/details
    } catch (err) {
      setError("Failed to update driver");
    }
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Edit Driver</h2>

      {error && <p className="text-red-500 mb-3">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="driver_name"
          value={formData.driver_name}
          onChange={handleChange}
          placeholder="Driver Name"
          className="w-full border px-3 py-2 rounded"
        />

        <input
          name="phone_number"
          value={formData.phone_number}
          onChange={handleChange}
          placeholder="Phone Number"
          className="w-full border px-3 py-2 rounded"
        />

        <input
          name="area"
          value={formData.area}
          onChange={handleChange}
          placeholder="Area"
          className="w-full border px-3 py-2 rounded"
        />

        <textarea
          name="permanent_address"
          value={formData.permanent_address}
          onChange={handleChange}
          placeholder="Permanent Address"
          className="w-full border px-3 py-2 rounded"
        />

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-gray-100 rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditDriver;
