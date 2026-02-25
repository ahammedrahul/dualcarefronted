import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import {
  Mail,
  Lock,
  Loader2,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";
import bgImage from "../tab.png";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      const { token, role } = res.data;

      localStorage.clear();
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      navigate(role === "patient" ? "/patient" : "/doctor-dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Invalid credentials. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 px-4 py-6">

      {/* Card */}
      <div className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl ">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})` }}
        />

        {/* Dark Overlay (No blur, No glass) */}
        <div className="absolute inset-0 bg-black/10 " />

        {/* Content */}
        <div className="relative z-10 p-6 sm:p-8 text-white">

          {/* Header */}
          <div className="mb-6 text-center">
            <div className="inline-flex items-center justify-center w-11 h-11 bg-blue-600 rounded-2xl mb-3">
              <Lock size={22} />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-black">
              Welcome Back
            </h2>
            <p className="text-xs sm:text-sm mt-1 text-black">
              Sign in to your account
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 p-3 bg-red-600 text-white text-sm rounded-xl text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-black">
                Email
              </label>
              <div className="relative mt-1">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  size={16}
                />
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="w-full pl-9 pr-4 py-2.5 bg-white text-black border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-xs uppercase tracking-widest text-black font-bold">
                Password
              </label>
              <div className="relative mt-1">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  size={16}
                />
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  className="w-full pl-9 pr-9 py-2.5 bg-white text-black border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  value={form.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-black py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-all mt-2 text-sm"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <>
                  Sign In
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-5 text-center">
            <p className="text-xs sm:text-sm text-blue-700">
              New here?{" "}
              <Link
                to="/register"
                className="font-semibold text-blue-900 hover:underline"
              >
                Create account
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;