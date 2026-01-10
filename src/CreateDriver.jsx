import React, { useState } from "react";

export default function CreateDriver() {
    const [documents, setDocuments] = useState({
        profile: null,
        license: null,
        adhar: null,
        rc: null,
    });

    const handleUpload = (key, file) => {
        if (!file) return;
        setDocuments(prev => ({ ...prev, [key]: file }));
    };

    const handleCancel = key => {
        setDocuments(prev => ({ ...prev, [key]: null }));
    };

    return (
        <div className="min-h-screen bg-[#F6F8FB] flex justify-center py-10">
            <div className="w-full max-w-[1200px] px-6">

                <h1 className="text-center text-[18px] font-medium text-blue-600 mb-6">
                    Create New Driver
                </h1>

                <form className="bg-white rounded-xl border border-gray-200 p-8 space-y-8">

                    <Section title="Driver Details">
                        <Grid>
                            <Input label="Driver Name" />
                            <Input label="Driver Id" />
                            <Input label="Phone Number" />
                            <Input label="Driving Licence Number" />
                            <Input label="Permanent Address" />
                            <Input label="Area" />
                        </Grid>
                    </Section>

                    <Section title="Vehicle Details">
                        <Grid>
                            <Input label="Vehicle Number" />
                            <Input label="Vehicle Model" />
                            <Input label="Vehicle Owner" />
                        </Grid>
                    </Section>

                    <Section title="Bank Details">
                        <Grid>
                            <Input label="Account Number" />
                            <Input label="Bank Name" />
                            <Input label="Branch Name" />
                            <Input label="IFSC Code" />
                            <Input label="Branch Name" />
                        </Grid>
                    </Section>

                    <Section title="Documents Uploaded">
                        <div className="grid grid-cols-2 gap-x-10 gap-y-6">

                            <Upload
                                label="Profile Picture"
                                file={documents.profile}
                                onUpload={file => handleUpload("profile", file)}
                                onCancel={() => handleCancel("profile")}
                            />

                            <Upload
                                label="Driving License"
                                file={documents.license}
                                onUpload={file => handleUpload("license", file)}
                                onCancel={() => handleCancel("license")}
                            />

                            <Upload
                                label="Adhar Card"
                                file={documents.adhar}
                                onUpload={file => handleUpload("adhar", file)}
                                onCancel={() => handleCancel("adhar")}
                            />

                            <Upload
                                label="Vehicle RC"
                                file={documents.rc}
                                onUpload={file => handleUpload("rc", file)}
                                onCancel={() => handleCancel("rc")}
                            />

                        </div>
                    </Section>

                    <div className="pt-6 border-t flex flex-col items-center gap-4">
                        <h1 className="text-sm font-semibold text-gray-800">
                            Actions
                        </h1>

                        <div className="flex justify-center gap-6">
                            <button
                                type="button"
                                className="w-[160px] h-[44px] rounded-full border border-blue-500 text-blue-600 text-sm font-medium"
                            >
                                Back
                            </button>

                            <button
                                type="submit"
                                className="w-[160px] h-[44px] rounded-full bg-blue-600 text-white text-sm font-medium"
                            >
                                Save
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
        <h2 className="text-[14px] font-semibold text-gray-800 mb-4">
            {title}
        </h2>
        {children}
    </div>
);

const Grid = ({ children }) => (
    <div className="grid grid-cols-3 gap-x-8 gap-y-6">
        {children}
    </div>
);

const Input = ({ label }) => (
    <div className="flex flex-col gap-1">
        <label className="text-[12px] text-gray-700">{label}</label>
        <input
            type="text"
            required
            className="h-[42px] rounded-lg border border-gray-200 px-4 text-sm
                 focus:outline-none focus:ring-2 focus:ring-blue-400"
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
                        className="inline-flex items-center justify-center h-[36px] px-6 rounded-full border
                       border-blue-400 text-blue-600 text-sm cursor-pointer hover:bg-blue-50"
                    >
                        Upload
                    </label>
                    <input
                        id={id}
                        type="file"
                        accept="image/*"
                        required
                        hidden
                        onChange={e => onUpload(e.target.files[0])}
                    />
                </>
            ) : (
                <div className="flex items-center gap-4">
                    <img
                        src={preview}
                        alt={label}
                        className="w-16 h-16 rounded-md object-cover border"
                    />
                    <div className="flex flex-col gap-2">

                        <span className="text-xs text-green-600 font-medium">
                            Uploaded
                        </span>
                        <button
                            type="button"
                            onClick={onCancel}
                            className="text-xs text-red-500 underline"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
