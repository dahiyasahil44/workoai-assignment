import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { Link } from "react-router-dom";

export default function Register() {
  const { login } = useAuth(); // auto-login after register

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");

    try {
      const res = await api.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
      });
      login(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md border border-sky-100 overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 px-6 py-5">
          <h2 className="text-white text-xl font-semibold">
            Create Account
          </h2>
          <p className="text-sky-100 text-sm mt-1">
            Register to start referring candidates
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">

          <Input
            label="Full Name"
            name="name"
            placeholder="John Doe"
            value={form.name}
            onChange={handleChange}
          />

          <Input
            label="Email Address"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
          />

          <Input
            label="Password"
            type="password"
            name="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
          />

          <Input
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            placeholder="••••••••"
            value={form.confirmPassword}
            onChange={handleChange}
          />

          {/* Error */}
          {error && (
            <p className="text-sm text-red-500 text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r
                       from-sky-500 via-cyan-500 to-blue-600
                       py-3 text-sm font-semibold text-white
                       hover:opacity-90 transition shadow-md"
          >
            Register
          </button>

          <p className="text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link to="/login" className="text-sky-600 hover:underline">
  Login
</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

/* ========================= */
/* Reusable Input Component */
/* ========================= */
function Input({ label, type = "text", placeholder, name, value, onChange }) {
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
