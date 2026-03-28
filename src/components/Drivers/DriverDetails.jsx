import { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import {
  updateDriver,
  deleteDriver,
  removeDriverZone,
  updateDriverZone,
} from "../../api/DriversApi";
import { fetchAllZones } from "../../api/ZoneApi";
import { assignZoneToDriver, fetchDriverZone } from "../../api/DriversApi";
import Swal from "sweetalert2";

const DriverDetailsModal = ({ driverId, onClose }) => {
  const [driver, setDriver] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [isEdit, setIsEdit] = useState(false);
  const [previewFile, setPreviewFile] = useState(null);
  const [zones, setZones] = useState([]);
  const [selectedZone, setSelectedZone] = useState("");
  // const [assignedZone, setAssignedZone] = useState(null);
  const [assignedZone, setAssignedZone] = useState([]);
  const [editingZoneId, setEditingZoneId] = useState(null);
  const [editingZoneValue, setEditingZoneValue] = useState("");
  const [assigning, setAssigning] = useState(false);

  useEffect(() => {
    const fetchDriver = async () => {
      try {
        const res = await axiosInstance.get(`/admin/drivers/${driverId}/`);
        setDriver(res.data);
        setFormData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDriver();
  }, [driverId]);

  const handleRemoveZone = async (zoneAssignId) => {
    const confirm = await Swal.fire({
      title: "Remove zone?",
      icon: "warning",
      showCancelButton: true,
    });

    if (!confirm.isConfirmed) return;

    try {
      await removeDriverZone(zoneAssignId);

      const updatedZone = await fetchDriverZone(driverId);
      setAssignedZone([...(updatedZone || [])].reverse());

      Swal.fire("Removed!", "", "success");
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to remove zone", "error");
    }
  };

  useEffect(() => {
    const loadZones = async () => {
      try {
        const res = await fetchAllZones(1);

        // adjust depending on API structure
        setZones(res.results || res);
      } catch (err) {
        console.error("Failed to load zones", err);
      }
    };

    loadZones();
  }, []);

  useEffect(() => {
    const loadDriverZone = async () => {
      try {
        const res = await fetchDriverZone(driverId);

        // ✅ show latest assigned zone first
        setAssignedZone((res || []).reverse());
      } catch (err) {
        console.error("Failed to fetch driver zone", err);
      }
    };

    loadDriverZone();
  }, [driverId]);

  const handleAssignZone = async () => {
    if (!selectedZone) {
      return Swal.fire("Error", "Please select a zone", "error");
    }

    const alreadyAssigned = (assignedZone || []).some(
      (z) => Number(z.zone) === Number(selectedZone),
    );

    if (alreadyAssigned) {
      return Swal.fire({
        icon: "warning",
        title: "Already Assigned",
        text: "This zone is already assigned to this driver",
      });
    }

    try {
      setAssigning(true); // ✅ START LOADING

      await assignZoneToDriver(driverId, {
        zone: Number(selectedZone),
      });

      const updatedZone = await fetchDriverZone(driverId);
      setAssignedZone([...(updatedZone || [])].reverse());

      setSelectedZone("");

      Swal.fire({
        icon: "success",
        title: "Zone assigned successfully",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error("ZONE ERROR:", err.response?.data);
      Swal.fire("Error", "Zone assignment failed", "error");
    } finally {
      setAssigning(false); // ✅ STOP LOADING
    }
  };

  // TEXT INPUT
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // FILE INPUT
  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.files[0],
    });
  };

  // ✅ DOWNLOAD (FIXED)
  const handleDownload = async (url) => {
    try {
      const response = await axiosInstance.get(url, {
        responseType: "blob",
      });

      const blob = new Blob([response.data]);
      const downloadUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = url.split("/").pop() || "file";

      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Download failed", error);
      Swal.fire("Error", "Download failed", "error");
    }
  };

  const handleUpdateZone = async (zoneAssignId) => {
    if (!editingZoneValue) {
      return Swal.fire("Error", "Select a zone", "error");
    }

    try {
      await updateDriverZone(zoneAssignId, {
        zone: Number(editingZoneValue),
      });

      const updatedZone = await fetchDriverZone(driverId);
      setAssignedZone([...(updatedZone || [])].reverse());

      setEditingZoneId(null);
      setEditingZoneValue("");

      Swal.fire("Updated!", "Zone updated successfully", "success");
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Failed to update zone", "error");
    }
  };

  // UPDATE
  const handleUpdate = async () => {
    try {
      const data = new FormData();

      // ✅ MAP CORRECTLY TO BACKEND KEYS
      data.append("full_name", formData.driver_name || "");
      data.append("email", formData.user_email || "");
      data.append("phone_number", formData.phone_number || "");
      data.append(
        "driving_licence_number",
        formData.driving_licence_number || "",
      );
      data.append("permanent_address", formData.permanent_address || "");
      data.append("area", formData.area || "");

      data.append("vehicle_number", formData.vehicle_number || "");
      data.append("vehicle_model", formData.vehicle_model || "");
      data.append("vehicle_owner", formData.vehicle_owner || "");

      data.append("account_number", formData.account_number || "");
      data.append("bank_name", formData.bank_name || "");
      data.append("branch_name", formData.branch_name || ""); // ⚠️ IMPORTANT
      data.append("ifsc_code", formData.ifsc_code || "");

      // ✅ FILES (ONLY IF FILE OBJECT)
      if (formData.profile_picture instanceof File) {
        data.append("profile_picture", formData.profile_picture);
      }
      if (formData.driving_license instanceof File) {
        data.append("driving_license", formData.driving_license);
      }
      if (formData.aadhar_card instanceof File) {
        data.append("aadhar_card", formData.aadhar_card);
      }
      if (formData.vehicle_rc instanceof File) {
        data.append("vehicle_rc", formData.vehicle_rc);
      }

      await updateDriver(driverId, data);

      setIsEdit(false);

      Swal.fire({
        icon: "success",
        title: "Updated successfully",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error(err.response?.data); // 🔥 IMPORTANT DEBUG
      Swal.fire("Error", "Update failed", "error");
    }
  };
  // DELETE
  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Delete Driver?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
    });

    if (!result.isConfirmed) return;

    await deleteDriver(driverId);
    onClose();
  };

  if (loading || !driver) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      {/* MAIN MODAL */}
      <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl shadow-lg">
        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <div>
            <h1 className="text-lg font-semibold text-gray-800">
              {driver.driver_name}
            </h1>
            <p className="text-xs text-gray-400">
              Driver ID: #{driver.driver_id}
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 text-lg"
          >
            ✕
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-6">
          <Section title="Personal Information">
            <Grid>
              <Field
                label="Name"
                name="driver_name"
                value={formData.driver_name}
                editable={isEdit}
                onChange={handleChange}
              />
              <Field
                label="Phone"
                name="phone_number"
                value={formData.phone_number}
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
              <Field
                label="Address"
                name="permanent_address"
                value={formData.permanent_address}
                editable={isEdit}
                onChange={handleChange}
              />
            </Grid>
          </Section>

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
                label="Model"
                name="vehicle_model"
                value={formData.vehicle_model}
                editable={isEdit}
                onChange={handleChange}
              />
              <Field
                label="Owner"
                name="vehicle_owner"
                value={formData.vehicle_owner}
                editable={isEdit}
                onChange={handleChange}
              />
            </Grid>
          </Section>
          <Section title="Assign Zone">
            <div className="flex gap-3 items-center">
              <select
                value={selectedZone}
                onChange={(e) => setSelectedZone(Number(e.target.value))}
                className="px-3 py-2 border rounded-md text-sm w-full"
              >
                <option value="">Select Zone</option>
                {zones.map((zone) => {
                  const isAssigned = (assignedZone || []).some(
                    (z) => Number(z.zone) === Number(zone.id),
                  );

                  return (
                    <option key={zone.id} value={zone.id}>
                      {zone.name || `Zone ${zone.id}`}
                      {isAssigned ? " (Already assigned)" : ""}
                    </option>
                  );
                })}
              </select>

              <button
                onClick={handleAssignZone}
                disabled={assigning}
                className={`px-4 py-2 text-white text-sm rounded-md ${
                  assigning ? "bg-gray-400 cursor-not-allowed" : "bg-green-600"
                }`}
              >
                {assigning ? "Assigning..." : "Assign"}
              </button>
            </div>
          </Section>
          <Section title="Assigned Zone">
            <div className="px-3 py-2 text-sm bg-gray-100 rounded-md">
              {assignedZone && assignedZone.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {assignedZone.map((z) => (
                    <div
                      key={z.id}
                      className="flex items-center gap-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-md"
                    >
                      {editingZoneId === z.id ? (
                        <>
                          <select
                            value={editingZoneValue}
                            onChange={(e) =>
                              setEditingZoneValue(e.target.value)
                            }
                            className="text-xs border rounded px-1 py-0.5"
                          >
                            <option value="">Select</option>
                            {zones.map((zone) => (
                              <option key={zone.id} value={zone.id}>
                                {zone.name}
                              </option>
                            ))}
                          </select>

                          <button
                            onClick={() => handleUpdateZone(z.id)}
                            className="text-green-600"
                          >
                            ✔
                          </button>

                          <button
                            onClick={() => setEditingZoneId(null)}
                            className="text-gray-500"
                          >
                            ✕
                          </button>
                        </>
                      ) : (
                        <>
                          <span>{z.zone_name}</span>

                          {/* EDIT BUTTON */}
                          <button
                            onClick={() => {
                              setEditingZoneId(z.id);
                              setEditingZoneValue(z.zone);
                            }}
                            className="text-yellow-600 text-xs"
                          >
                            ✎
                          </button>

                          {/* DELETE BUTTON */}
                          <button
                            onClick={() => handleRemoveZone(z.id)}
                            className="text-red-500 text-xs"
                          >
                            ✕
                          </button>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                "No zone assigned"
              )}
            </div>
          </Section>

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
                label="IFSC Code"
                name="ifsc_code"
                value={formData.ifsc_code}
                editable={isEdit}
                onChange={handleChange}
              />
            </Grid>
          </Section>

          {/* DOCUMENTS */}
          <Section title="Documents">
            <Grid>
              <FileField
                label="Profile Picture"
                name="profile_picture"
                value={formData.profile_picture}
                onChange={handleFileChange}
                isEdit={isEdit}
                onView={setPreviewFile}
                onDownload={handleDownload}
              />
              <FileField
                label="Driving License"
                name="driving_license"
                value={formData.driving_license}
                onChange={handleFileChange}
                isEdit={isEdit}
                onView={setPreviewFile}
                onDownload={handleDownload}
              />
              <FileField
                label="Aadhar Card"
                name="aadhar_card"
                value={formData.aadhar_card}
                onChange={handleFileChange}
                isEdit={isEdit}
                onView={setPreviewFile}
                onDownload={handleDownload}
              />
              <FileField
                label="Vehicle RC"
                name="vehicle_rc"
                value={formData.vehicle_rc}
                onChange={handleFileChange}
                isEdit={isEdit}
                onView={setPreviewFile}
                onDownload={handleDownload}
              />
            </Grid>
          </Section>
        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t bg-gray-50">
          {isEdit && (
            <button
              onClick={() => setIsEdit(false)}
              className="px-4 py-2 text-sm border rounded-md"
            >
              Cancel
            </button>
          )}

          <button
            onClick={isEdit ? handleUpdate : () => setIsEdit(true)}
            className="px-5 py-2 text-sm bg-blue-600 text-white rounded-md"
          >
            {isEdit ? "Save" : "Edit"}
          </button>

          <button
            onClick={handleDelete}
            className="px-5 py-2 text-sm bg-red-600 text-white rounded-md"
          >
            Delete
          </button>
        </div>
      </div>

      {/* ✅ PREVIEW MODAL */}
      {previewFile && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70">
          <div className="bg-white p-4 rounded-lg max-w-3xl w-full relative">
            <button
              onClick={() => setPreviewFile(null)}
              className="absolute top-2 right-3 text-lg"
            >
              ✕
            </button>

            {previewFile.match(/\.(jpeg|jpg|png|gif)$/i) ? (
              <img
                src={previewFile}
                alt="preview"
                className="w-full max-h-[80vh] object-contain"
              />
            ) : (
              <iframe
                src={previewFile}
                title="doc"
                className="w-full h-[80vh]"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DriverDetailsModal;

/* COMPONENTS */

const Section = ({ title, children }) => (
  <div>
    <h2 className="text-sm font-medium text-gray-700 mb-3">{title}</h2>
    {children}
  </div>
);

const Grid = ({ children }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
);

const FileField = ({
  label,
  name,
  value,
  onChange,
  isEdit,
  onView,
  onDownload,
}) => {
  const baseURL = (axiosInstance.defaults.baseURL || "").replace(/\/$/, "");

  // value can be a string (URL from server) OR a File object (newly picked)
  const isFile = value instanceof File;

  const fileUrl = isFile
    ? URL.createObjectURL(value) // blob preview for newly picked file
    : value
      ? value.startsWith("http")
        ? value
        : `${baseURL}/${value.replace(/^\//, "")}`
      : null;

  return (
    <div>
      <p className="text-xs text-gray-400 mb-1">{label}</p>

      {fileUrl ? (
        <div className="flex flex-col gap-2 mb-2">
          {/* Preview / View / Download row */}
          <div className="flex gap-4 items-center">
            {isFile ? (
              // Newly picked file — show inline preview + "Change" label
              fileUrl.match(/\.(jpeg|jpg|png|gif|webp)$/i) ||
              value.type?.startsWith("image/") ? (
                <img
                  src={fileUrl}
                  alt={label}
                  className="w-14 h-14 rounded-md object-cover border"
                />
              ) : (
                <span className="text-xs text-gray-600 truncate max-w-[160px]">
                  📄 {value.name}
                </span>
              )
            ) : (
              // Existing server file — View / Download buttons
              <>
                <button
                  onClick={() => onView(fileUrl)}
                  className="text-blue-600 text-xs"
                >
                  View
                </button>
                <button
                  onClick={() => onDownload(fileUrl)}
                  className="text-green-600 text-xs"
                >
                  Download
                </button>
              </>
            )}
          </div>
        </div>
      ) : (
        <p className="text-xs text-gray-400 mb-1">No file uploaded</p>
      )}

      {/* File input — always visible in edit mode */}
      {isEdit && (
        <label className="inline-flex items-center gap-1 cursor-pointer mt-1">
          <span className="text-xs text-blue-600 underline">
            {fileUrl ? "Change file" : "Upload file"}
          </span>
          <input
            type="file"
            name={name}
            onChange={onChange}
            className="hidden"
          />
        </label>
      )}
    </div>
  );
};
const Field = ({ label, name, value, editable, onChange }) => (
  <div>
    <p className="text-xs text-gray-400 mb-1">{label}</p>
    {editable ? (
      <input
        name={name}
        value={value || ""}
        onChange={onChange}
        className="w-full px-3 py-2 text-sm border rounded-md"
      />
    ) : (
      <div className="px-3 py-2 text-sm bg-gray-100 rounded-md">
        {value || "-"}
      </div>
    )}
  </div>
);
