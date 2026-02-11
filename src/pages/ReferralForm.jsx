import api from "../services/api";
import { useState } from "react";

export default function ReferralForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    jobTitle: "",
  });

  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) =>
        formData.append(key, form[key])
      );
      if (resume) {
        formData.append("resume", resume);
      }

      await api.post("/candidates", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Candidate referred successfully");
      setForm({ name: "", email: "", phone: "", jobTitle: "" });
      setResume(null);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.msg ||
        "Upload failed"
      );
    }
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-sky-50 flex items-start justify-center px-4 py-10">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-md border border-sky-100 overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 px-6 py-4">
          <h2 className="text-white text-lg font-semibold">
            Refer a Candidate
          </h2>
          <p className="text-sky-100 text-sm mt-1">
            Fill in candidate details and submit the referral
          </p>
        </div>

        {/* Form */}
        <form className="p-6 space-y-4" onSubmit={handleSubmit}>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          {/* Name */}
          <Input
            label="Candidate Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter full name"
          />

          {/* Email */}
          <Input
            label="Email Address"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="candidate@email.com"
          />

          {/* Phone */}
          <Input
            label="Phone Number"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91XXXXXXXXXX"
          />

          {/* Job Title */}
          <Input
            label="Job Title"
            name="jobTitle"
            value={form.jobTitle}
            onChange={handleChange}
            placeholder="Frontend Developer"
          />

          <Input
            label="Resume (PDF)"
            type="file"
            accept=".pdf"
            onChange={(e) => setResume(e.target.files[0])}
          />

          {/* Submit */}
          <button
            type="submit"
            className="w-full mt-4 rounded-xl bg-gradient-to-r
                       from-sky-500 via-cyan-500 to-blue-600
                       py-3 text-sm font-semibold text-white
                       hover:opacity-90 transition shadow-md"
          >
            Submit Referral
          </button>
        </form>
      </div>
    </div>
  );
}

/* Reusable Input */
function Input({ label, name, value, onChange, type = "text", placeholder }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 mb-1">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
        className="w-full rounded-lg border border-sky-200 bg-white
                   px-3 py-2 text-sm
                   focus:outline-none focus:ring-2 focus:ring-sky-400
                   focus:border-sky-400 transition"
      />
    </div>
  );
}
