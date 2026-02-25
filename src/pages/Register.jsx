import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Shield, User, CheckCircle } from "lucide-react";
import bgImage from "../tab.png";   // ✅ DualCare background image

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailValid, setEmailValid] = useState(null);

  const navigate = useNavigate();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "email") {
      setEmailValid(emailRegex.test(value));
    }

    if (error) setError("");
  };

  const handleRoleToggle = (role) => {
    setForm({ ...form, role });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      navigate("/login", {
        state: { message: "Account created successfully!" },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const isFormValid =
    form.name && form.email && form.password && emailValid;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4">

      <div className="w-full max-w-4xl shadow-2xl rounded-2xl overflow-hidden grid md:grid-cols-2">

        {/* LEFT PANEL - DARK BLUE GRADIENT */}
        <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-blue-900 via-blue-700 to-indigo-800 text-white p-10">
          <h2 className="text-3xl font-bold mb-4">
            Welcome to Dual<span className="text-blue-200">Care</span>
          </h2>
          <p className="text-sm opacity-90">
            Secure medical appointment and patient management platform.
          </p>
        </div>

        {/* RIGHT FORM PANEL WITH BACKGROUND IMAGE */}
        <div className="relative ">

          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-black/10"
            style={{ backgroundImage: `url(${bgImage})` }}
          />

          {/* Overlay for readability */}
          <div className="absolute inset-0" />

          {/* Form Content */}
          <div className="relative z-10 p-6 sm:p-10">

            <h2 className="text-2xl font-bold text-slate-900 mb-1">
              Create Account
            </h2>
            <p className="text-slate-600 text-sm mb-6">
              Join our healthcare network
            </p>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 p-2 text-xs rounded mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <input
                name="name"
                required
                placeholder="Full Name"
                className="w-full border border-black rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition"
                onChange={handleChange}
              />

              {/* Email */}
              <div className="relative">
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Email Address"
                  className={`w-full border rounded-lg p-3 text-sm outline-none transition ${
                    emailValid === false
                      ? "border-red-400 focus:ring-2 focus:ring-red-400"
                      : emailValid === true
                      ? "border-green-400 focus:ring-2 focus:ring-green-400"
                      : "border-black focus:ring-2 focus:ring-blue-500"
                  }`}
                  onChange={handleChange}
                />

                {emailValid && (
                  <CheckCircle
                    size={18}
                    className="absolute right-3 top-3 text-green-500"
                  />
                )}
              </div>

              {/* Password */}
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Password"
                  className="w-full border border-black rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition"
                  onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-500 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Role Toggle */}
              <div className="flex bg-slate-100 rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => handleRoleToggle("patient")}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-sm rounded-md transition ${
                    form.role === "patient"
                      ? "bg-white shadow text-blue-600"
                      : "text-slate-600"
                  }`}
                >
                  <User size={14} />
                  Patient
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleToggle("admin")}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-sm rounded-md transition ${
                    form.role === "admin"
                      ? "bg-white shadow text-blue-600"
                      : "text-slate-600"
                  }`}
                >
                  <Shield size={14} />
                  Admin
                </button>
              </div>

              {/* Submit */}
              <button
                disabled={!isFormValid || loading}
                className={`w-full py-3 rounded-lg text-sm font-semibold text-white transition ${
                  !isFormValid || loading
                    ? "bg-blue-300 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-700 to-indigo-700 hover:opacity-90 active:scale-95 shadow-md"
                }`}
              >
                {loading ? "Creating Account..." : "Register"}
              </button>

            </form>

            <p className="text-center text-xs text-slate-600 mt-4">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-700 font-semibold hover:underline">
                Login
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;