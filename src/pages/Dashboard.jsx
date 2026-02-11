import { useState, useEffect } from "react";
import CandidateCard from "../components/CandidateCard";
import SearchBar from "../components/SearchBar";
import api from "../services/api";


export default function Dashboard() {
  const [candidates, setCandidates] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    const res = await api.get("/candidates");
    setCandidates(res.data);
  };

  const handleStatusUpdate = (id, newStatus) => {
    setCandidates((prev) =>
      prev.map((c) =>
        c._id === id ? { ...c, status: newStatus } : c
      )
    );
  };

  // Stats
  const total = candidates.length;
  const pending = candidates.filter(c => c.status === "Pending").length;
  const reviewed = candidates.filter(c => c.status === "Reviewed").length;
  const hired = candidates.filter(c => c.status === "Hired").length;

  const filtered = candidates.filter(
    (c) =>
      c.jobTitle.toLowerCase().includes(search.toLowerCase()) ||
      c.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 space-y-6">
      
      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard title="Total" value={total} />
        <StatCard title="Pending" value={pending} color="sky" />
        <StatCard title="Reviewed" value={reviewed} color="yellow" />
        <StatCard title="Hired" value={hired} color="emerald" />
      </div>

      {/* Search */}
      <SearchBar setSearch={setSearch} />

      {/* Candidates Grid */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((candidate) => (
          <CandidateCard
            key={candidate.id}
            candidate={candidate}
            onStatusUpdate={handleStatusUpdate}
          />
        ))}
      </div>
    </div>
  );
}

/* ========================= */
/* Reusable Stat Card */
/* ========================= */
function StatCard({ title, value, color = "blue" }) {
  const colors = {
    blue: "from-sky-500 to-blue-600",
    sky: "from-sky-400 to-cyan-500",
    yellow: "from-yellow-400 to-amber-500",
    emerald: "from-emerald-400 to-green-500",
  };

  return (
    <div className="rounded-2xl bg-white border border-sky-100 shadow-sm overflow-hidden">
      <div className={`h-2 bg-gradient-to-r ${colors[color]}`} />
      <div className="p-4">
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}
