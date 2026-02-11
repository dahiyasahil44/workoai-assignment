import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-white text-lg sm:text-xl font-semibold tracking-wide">
          Candidate Referral System
        </h1>

        <div className="flex items-center gap-3 sm:gap-4">

          <Link
            to="/"
            className="px-4 py-2 text-sm text-white rounded-lg
                       bg-white/10 hover:bg-white/20 transition"
          >
            Dashboard
          </Link>

          <Link
            to="/refer"
            className="px-4 py-2 text-sm text-sky-600 rounded-lg
                       bg-white hover:bg-sky-50 transition shadow-sm"
          >
            Refer
          </Link>

          {/* User */}
          <div className="hidden sm:flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg text-white text-sm">
            👤 {user?.email}
          </div>

          <button
            onClick={logout}
            className="px-3 py-2 text-sm text-white rounded-lg
                       bg-red-500/80 hover:bg-red-500 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
