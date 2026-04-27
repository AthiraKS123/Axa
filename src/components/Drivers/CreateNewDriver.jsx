import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createDriver, updateDriver } from "../../api/DriversApi";
import axiosInstance from "../../api/axiosInstance";

export default function CreateNewDriver() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({});

  const [documents, setDocuments] = useState({
    profile: null,
    license: null,
    adhar: null,
    rc: null,
  });

  const [driverDetails, setDriverDetails] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    driving_licence_number: "",
    permanent_address: "",
    area: "",
    vehicle_number: "",
    vehicle_model: "",
    vehicle_owner: "",
    account_number: "",
    bank_name: "",
    branch_name: "",
    ifsc_code: "",
    is_active: true,
  });

  const [existingDocs, setExistingDocs] = useState({
    profile: null,
    license: null,
    adhar: null,
    rc: null,
  });

  // 🔹 Fetch (edit)
  useEffect(() => {
    if (!isEdit) return;

    const fetchDriver = async () => {
      try {
        const res = await axiosInstance.get(`/admin/drivers/${id}/`);

        setDriverDetails({
          full_name: res.data.driver_name || "",
          email: res.data.user_email || "",
          phone_number: res.data.phone_number || "",
          driving_licence_number: res.data.driving_licence_number || "",
          permanent_address: res.data.permanent_address || "",
          area: res.data.area || "",
          vehicle_number: res.data.vehicle_number || "",
          vehicle_model: res.data.vehicle_model || "",
          vehicle_owner: res.data.vehicle_owner || "",
          account_number: res.data.account_number || "",
          bank_name: res.data.bank_name || "",
          branch_name: res.data.branch_name || "",
          ifsc_code: res.data.ifsc_code || "",
          is_active: true,
        });

        setExistingDocs({
          profile: res.data.profile_picture || null,
          license: res.data.driving_license || null,
          adhar: res.data.aadhar_card || null,
          rc: res.data.vehicle_rc || null,
        });
      } catch (err) {
        console.error("Failed to load driver");
      }
    };

    fetchDriver();
  }, [id, isEdit]);

  // 🔹 Input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setDriverDetails((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // 🔹 File upload
  const handleUpload = (key, file) => {
    if (!file) return;

    setDocuments((prev) => ({ ...prev, [key]: file }));

    setErrors((prev) => ({
      ...prev,
      [key]: "",
    }));
  };

  const handleCancel = (key) => {
    setDocuments((prev) => ({ ...prev, [key]: null }));
  };

const validate = () => {
  const newErrors = {};

  // NAME
  if (!driverDetails.full_name.trim()) {
    newErrors.full_name = "Name is required";
  }

  // PHONE
  if (!driverDetails.phone_number.trim()) {
    newErrors.phone_number = "Phone is required";
  } else if (driverDetails.phone_number.length !== 10) {
    newErrors.phone_number = "Enter 10 digit number";
  }

  // EMAIL
  if (!driverDetails.email.trim()) {
    newErrors.email = "Email is required";
  } else if (!driverDetails.email.includes("@")) {
    newErrors.email = "Invalid email";
  }

  // LICENSE
  if (!driverDetails.driving_licence_number.trim()) {
    newErrors.driving_licence_number = "Required";
  }

  // ADDRESS
  if (!driverDetails.permanent_address.trim()) {
    newErrors.permanent_address = "Required";
  }

  // AREA
  if (!driverDetails.area.trim()) {
    newErrors.area = "Required";
  }

  // VEHICLE
  if (!driverDetails.vehicle_number.trim()) {
    newErrors.vehicle_number = "Required";
  }

  if (!driverDetails.vehicle_model.trim()) {
    newErrors.vehicle_model = "Required";
  }

  if (!driverDetails.vehicle_owner.trim()) {
    newErrors.vehicle_owner = "Required";
  }

  // BANK
  if (!driverDetails.account_number.trim()) {
    newErrors.account_number = "Required";
  }

  if (!driverDetails.bank_name.trim()) {
    newErrors.bank_name = "Required";
  }

  if (!driverDetails.branch_name.trim()) {
    newErrors.branch_name = "Required";
  }

  if (!driverDetails.ifsc_code.trim()) {
    newErrors.ifsc_code = "Required";
  }

  // DOCUMENTS (only for create)
  if (!isEdit) {
    if (!documents.profile) newErrors.profile = "Required";
    if (!documents.license) newErrors.license = "Required";
    if (!documents.adhar) newErrors.adhar = "Required";
    if (!documents.rc) newErrors.rc = "Required";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

  // 🔹 Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const formData = new FormData();

    Object.entries(driverDetails).forEach(([k, v]) =>
      formData.append(k, v)
    );

    if (documents.profile)
      formData.append("profile_picture", documents.profile);
    if (documents.license)
      formData.append("driving_license", documents.license);
    if (documents.adhar)
      formData.append("aadhar_card", documents.adhar);
    if (documents.rc)
      formData.append("vehicle_rc", documents.rc);

    try {
      setLoading(true);

      if (isEdit) {
        await updateDriver(id, formData);
        alert("Driver updated successfully!");
      } else {
        await createDriver(formData);
        alert("Driver created successfully!");
      }

      // navigate("/drivers");
      navigate("/drivers");
window.location.reload();
    } catch (err) {
      console.error(err.response?.data);
      alert("Failed to save driver");
    } finally {
      setLoading(false);
    }
  };

  

  return (
    <div className="min-h-screen bg-[#F6F8FB] flex justify-center py-10">
      <div className="w-full max-w-300 px-6">
        <h1 className="text-center text-[18px] font-medium text-blue-600 mb-6">
          {isEdit ? "Edit Driver" : "Create New Driver"}
        </h1>

        <form
          className="bg-white rounded-xl border border-gray-200 p-8 space-y-8"
          onSubmit={handleSubmit}
        >
          {/* Driver */}
          <Section title="Driver Details">
            <Grid>
              <Input label="Driver Name" name="full_name" value={driverDetails.full_name} onChange={handleChange} error={errors.full_name} />
              <Input label="Phone Number" name="phone_number" value={driverDetails.phone_number} onChange={handleChange} error={errors.phone_number} />
              <Input label="Driving Licence Number" name="driving_licence_number" value={driverDetails.driving_licence_number} onChange={handleChange} error={errors.driving_licence_number} />
              <Input label="Permanent Address" name="permanent_address" value={driverDetails.permanent_address} onChange={handleChange} error={errors.permanent_address} />
              <Input label="Area" name="area" value={driverDetails.area} onChange={handleChange} error={errors.area} />
              <Input label="Email" name="email" value={driverDetails.email} onChange={handleChange} error={errors.email} />
            </Grid>
          </Section>

          {/* Vehicle */}
          <Section title="Vehicle Details">
            <Grid>
              <Input label="Vehicle Number" name="vehicle_number" value={driverDetails.vehicle_number} onChange={handleChange} error={errors.vehicle_number} />
              <Input label="Vehicle Model" name="vehicle_model" value={driverDetails.vehicle_model} onChange={handleChange} error={errors.vehicle_model} />
              <Input label="Vehicle Owner" name="vehicle_owner" value={driverDetails.vehicle_owner} onChange={handleChange} error={errors.vehicle_owner} />
            </Grid>
          </Section>

          {/* Bank */}
          <Section title="Bank Details">
            <Grid>
              <Input label="Account Number" name="account_number" value={driverDetails.account_number} onChange={handleChange} error={errors.account_number} />
              <Input label="Bank Name" name="bank_name" value={driverDetails.bank_name} onChange={handleChange} error={errors.bank_name} />
              <Input label="Branch Name" name="branch_name" value={driverDetails.branch_name} onChange={handleChange} error={errors.branch_name} />
              <Input label="IFSC Code" name="ifsc_code" value={driverDetails.ifsc_code} onChange={handleChange} error={errors.ifsc_code} />
            </Grid>
          </Section>

          {/* Documents */}
          <Section title="Documents Uploaded">
            <div className="grid grid-cols-2 gap-x-10 gap-y-6">
              <div>
                <Upload label="Profile Picture" file={documents.profile} existingUrl={existingDocs.profile} onUpload={(f)=>handleUpload("profile",f)} onCancel={()=>{handleCancel("profile"); setExistingDocs(p=>({...p,profile:null}))}} />
                {errors.profile && <p className="text-red-500 text-xs mt-1">{errors.profile}</p>}
              </div>

              <div>
                <Upload label="Driving License" file={documents.license} existingUrl={existingDocs.license} onUpload={(f)=>handleUpload("license",f)} onCancel={()=>{handleCancel("license"); setExistingDocs(p=>({...p,license:null}))}} />
                {errors.license && <p className="text-red-500 text-xs mt-1">{errors.license}</p>}
              </div>

              <div>
                <Upload label="Aadhar Card" file={documents.adhar} existingUrl={existingDocs.adhar} onUpload={(f)=>handleUpload("adhar",f)} onCancel={()=>{handleCancel("adhar"); setExistingDocs(p=>({...p,adhar:null}))}} />
                {errors.adhar && <p className="text-red-500 text-xs mt-1">{errors.adhar}</p>}
              </div>

              <div>
                <Upload label="Vehicle RC" file={documents.rc} existingUrl={existingDocs.rc} onUpload={(f)=>handleUpload("rc",f)} onCancel={()=>{handleCancel("rc"); setExistingDocs(p=>({...p,rc:null}))}} />
                {errors.rc && <p className="text-red-500 text-xs mt-1">{errors.rc}</p>}
              </div>
            </div>
          </Section>

          {/* Actions */}
          <div className="pt-6 border-t flex flex-col items-center gap-4">
            <h1 className="text-sm font-semibold text-gray-800">Actions</h1>
            <div className="flex justify-center gap-6">
              <button type="button" onClick={() => navigate("/drivers")} className="w-40 h-11 rounded-full border border-blue-500 text-blue-600 text-sm font-medium">Back</button>
              <button type="submit" className="w-40 h-11 rounded-full border border-blue-500 text-blue-600 text-sm font-medium">
                {loading ? "Saving..." : isEdit ? "Update" : "Save"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ---------- COMPONENTS ---------- */

const Section = ({ title, children }) => (
  <div>
    <h2 className="text-[14px] font-semibold text-gray-800 mb-4">{title}</h2>
    {children}
  </div>
);

const Grid = ({ children }) => (
  <div className="grid grid-cols-3 gap-x-8 gap-y-6">{children}</div>
);

const Input = ({ label, name, value, onChange, error }) => (
  <div className="flex flex-col gap-1">
    <label className="text-[12px] text-gray-700">{label}</label>
    <input
      type="text"
      name={name}
      value={value || ""}
      onChange={onChange}
      className={`h-10.5 rounded-lg border px-4 text-sm focus:outline-none focus:ring-2 ${
        error ? "border-red-400 focus:ring-red-400" : "border-gray-200 focus:ring-blue-400"
      }`}
    />
    {error && <p className="text-red-500 text-xs">{error}</p>}
  </div>
);

const Upload = ({ label, file, existingUrl, onUpload, onCancel }) => {
  const id = label.replace(/\s/g, "");

  const preview = file
    ? URL.createObjectURL(file)
    : existingUrl
    ? existingUrl.startsWith("http")
      ? existingUrl
      : `${import.meta.env.VITE_API_BASE_URL}${existingUrl}`
    : null;

  return (
    <div>
      <p className="text-[12px] text-gray-700 mb-2">{label}</p>

      {!preview ? (
        <>
          <label htmlFor={id} className="inline-flex items-center justify-center h-9 px-6 rounded-full border border-blue-400 text-blue-600 text-sm cursor-pointer">
            Upload
          </label>
          <input id={id} type="file" hidden onChange={(e) => onUpload(e.target.files[0])} />
        </>
      ) : (
        <div className="flex items-center gap-4">
          {preview.endsWith(".pdf") ? (
            <a href={preview} target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm underline">
              View PDF
            </a>
          ) : (
            <img src={preview} className="w-16 h-16 rounded-md object-cover border" />
          )}

          <button type="button" onClick={onCancel} className="text-xs text-red-500 underline">
            Remove
          </button>
        </div>
      )}
    </div>
  );
};