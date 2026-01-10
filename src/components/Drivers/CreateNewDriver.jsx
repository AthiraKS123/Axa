import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createDriver } from "../../api/DriversApi"; // use the API function

export default function CreateNewDriver() {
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
    });

    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setDriverDetails({ ...driverDetails, [e.target.name]: e.target.value });
    };

    const handleUpload = (key, file) => {
        if (!file) return;
        setDocuments((prev) => ({ ...prev, [key]: file }));
    };

    const handleCancel = (key) => {
        setDocuments((prev) => ({ ...prev, [key]: null }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        // Append driver details
        Object.entries(driverDetails).forEach(([key, value]) => {
            formData.append(key, value);
        });

        // Append documents only if they exist
        if (documents.profile) formData.append("profile_picture", documents.profile);
        if (documents.license) formData.append("driving_license", documents.license);
        if (documents.adhar) formData.append("aadhar_card", documents.adhar);
        if (documents.rc) formData.append("vehicle_rc", documents.rc);

        try {
            setLoading(true);
            await createDriver(formData); // API call
            alert("Driver created successfully!");
            navigate("/drivers"); // Go back to All Drivers
        } catch (err) {
            console.error(err);
            alert("Failed to create driver. Please check your inputs.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F6F8FB] flex justify-center py-10">
            <div className="w-full max-w-[1200px] px-6">
                <h1 className="text-center text-[18px] font-medium text-blue-600 mb-6">
                    Create New Driver
                </h1>

                <form
                    className="bg-white rounded-xl border border-gray-200 p-8 space-y-8"
                    onSubmit={handleSubmit}
                >
                    {/* ---------- Driver Details ---------- */}
                    <Section title="Driver Details">
                        <Grid>
                            <Input label="Driver Name" name="full_name" onChange={handleChange} value={driverDetails.full_name} />
                            <Input label="Phone Number" name="phone_number" onChange={handleChange} value={driverDetails.phone_number} />
                            <Input label="Driving Licence Number" name="driving_licence_number" onChange={handleChange} value={driverDetails.driving_licence_number} />
                            <Input label="Permanent Address" name="permanent_address" onChange={handleChange} value={driverDetails.permanent_address} />
                            <Input label="Area" name="area" onChange={handleChange} value={driverDetails.area} />
                            <Input label="Email" name="email" onChange={handleChange} value={driverDetails.email} />
                        </Grid>
                    </Section>

                    {/* ---------- Vehicle Details ---------- */}
                    <Section title="Vehicle Details">
                        <Grid>
                            <Input label="Vehicle Number" name="vehicle_number" onChange={handleChange} value={driverDetails.vehicle_number} />
                            <Input label="Vehicle Model" name="vehicle_model" onChange={handleChange} value={driverDetails.vehicle_model} />
                            <Input label="Vehicle Owner" name="vehicle_owner" onChange={handleChange} value={driverDetails.vehicle_owner} />
                        </Grid>
                    </Section>

                    {/* ---------- Bank Details ---------- */}
                    <Section title="Bank Details">
                        <Grid>
                            <Input label="Account Number" name="account_number" onChange={handleChange} value={driverDetails.account_number} />
                            <Input label="Bank Name" name="bank_name" onChange={handleChange} value={driverDetails.bank_name} />
                            <Input label="Branch Name" name="branch_name" onChange={handleChange} value={driverDetails.branch_name} />
                            <Input label="IFSC Code" name="ifsc_code" onChange={handleChange} value={driverDetails.ifsc_code} />
                        </Grid>
                    </Section>

                    {/* ---------- Documents ---------- */}
                    <Section title="Documents Uploaded">
                        <div className="grid grid-cols-2 gap-x-10 gap-y-6">
                            <Upload label="Profile Picture" file={documents.profile} onUpload={(file) => handleUpload("profile", file)} onCancel={() => handleCancel("profile")} />
                            <Upload label="Driving License" file={documents.license} onUpload={(file) => handleUpload("license", file)} onCancel={() => handleCancel("license")} />
                            <Upload label="Adhar Card" file={documents.adhar} onUpload={(file) => handleUpload("adhar", file)} onCancel={() => handleCancel("adhar")} />
                            <Upload label="Vehicle RC" file={documents.rc} onUpload={(file) => handleUpload("rc", file)} onCancel={() => handleCancel("rc")} />
                        </div>
                    </Section>

                    {/* ---------- Actions ---------- */}
                    <div className="pt-6 border-t flex flex-col items-center gap-4">
                        <h1 className="text-sm font-semibold text-gray-800">Actions</h1>
                        <div className="flex justify-center gap-6">
                            <button
                                type="button"
                                className="w-[160px] h-[44px] rounded-full border border-blue-500 text-blue-600 text-sm font-medium"
                                onClick={() => navigate("/drivers")}
                            >
                                Back
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-[160px] h-[44px] rounded-full bg-blue-600 text-white text-sm font-medium"
                            >
                                {loading ? "Saving..." : "Save"}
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

const Grid = ({ children }) => <div className="grid grid-cols-3 gap-x-8 gap-y-6">{children}</div>;

const Input = ({ label, name, value, onChange }) => (
    <div className="flex flex-col gap-1">
        <label className="text-[12px] text-gray-700">{label}</label>
        <input
            type="text"
            name={name}
            value={value || ""} // Avoid uncontrolled input error
            required
            onChange={onChange}
            className="h-[42px] rounded-lg border border-gray-200 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
    </div>
);

const Upload = ({ label, file, onUpload, onCancel }) => {
    const id = label.replace(/\s/g, "");
    const preview = file ? URL.createObjectURL(file) : null;

    return (
        <div>
            <p className="text-[12px] text-gray-700 mb-2">{label}</p>
            {!file ? (
                <>
                    <label
                        htmlFor={id}
                        className="inline-flex items-center justify-center h-[36px] px-6 rounded-full border border-blue-400 text-blue-600 text-sm cursor-pointer hover:bg-blue-50"
                    >
                        Upload
                    </label>
                    <input
                        id={id}
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => onUpload(e.target.files[0])}
                    />
                </>
            ) : (
                <div className="flex items-center gap-4">
                    <img src={preview} alt={label} className="w-16 h-16 rounded-md object-cover border" />
                    <div className="flex flex-col gap-2">
                        <span className="text-xs text-green-600 font-medium">Uploaded</span>
                        <button type="button" onClick={onCancel} className="text-xs text-red-500 underline">Cancel</button>
                    </div>
                </div>
            )}
        </div>
    );
};
