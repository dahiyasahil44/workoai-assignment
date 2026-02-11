import { useState } from "react";
import api from "../services/api";

export default function CandidateCard({ candidate, onStatusUpdate  }) {
  const [status, setStatus] = useState(candidate.status);

  const updateStatus = async (newStatus) => {
    try {
      await api.put(`/candidates/${candidate._id}/status`, {
        status: newStatus,
      });
      setStatus(newStatus);
      onStatusUpdate(candidate._id, newStatus);
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const statusColors = {
    Pending: "bg-sky-100 text-sky-700",
    Reviewed: "bg-yellow-100 text-yellow-700",
    Hired: "bg-emerald-100 text-emerald-700",
  };

  const resumeUrl = candidate.resumeUrl
    ? `http://localhost:5000${candidate.resumeUrl}`
    : null;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white 
                    border border-sky-100 shadow-sm 
                    hover:shadow-lg transition-all duration-300">

      {/* Gradient Accent */}
      <div className="h-2 bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-500" />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-base sm:text-lg font-semibold text-gray-800 leading-tight">
            {candidate.name}
          </h2>

          <span
            className={`text-xs px-3 py-1 rounded-full font-medium whitespace-nowrap ${statusColors[status]}`}
          >
            {status}
          </span>
        </div>

        {/* Job Title */}
        <div className="mt-3">
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Job Title
          </p>
          <p className="text-sm font-medium text-gray-700">
            {candidate.jobTitle}
          </p>
        </div>

        {/* Resume */}
        {resumeUrl && (
          <div className="mt-3">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium
                         text-sky-600 hover:text-sky-700 hover:underline"
            >
              📄 View Resume
            </a>
          </div>
        )}

        {/* Status Selector */}
        <div className="mt-4">
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Update Status
          </label>

          <select
            value={status}
            onChange={(e) => updateStatus(e.target.value)}
            className="w-full rounded-lg border border-sky-200 bg-sky-50 
                       px-3 py-2 text-sm text-gray-700
                       focus:outline-none focus:ring-2 focus:ring-sky-400
                       focus:border-sky-400 transition"
          >
            <option value="Pending">Pending</option>
            <option value="Reviewed">Reviewed</option>
            <option value="Hired">Hired</option>
          </select>
        </div>
      </div>
    </div>
  );
}
