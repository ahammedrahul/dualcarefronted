import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  LogOut,
  LayoutDashboard,
  Home,
  User,
  Stethoscope,
  UserPlus,
} from "lucide-react";
import { useEffect, useState } from "react";
import logo from "../images/dual.png";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // Determine dashboard path based on role
  const dashboardPath = role === "admin" ? "/doctor-dashboard" : "/patient";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/70 backdrop-blur-xl shadow-md" : "bg-white"
      } border-b border-slate-100`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
        
        {/* ================= LOGO ================= */}
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="DualCare Logo"
            className="h-14 sm:h-12 w-auto object-contain transition duration-300 hover:scale-105"
          />
          <span className="hidden sm:block text-xl font-black text-slate-900 tracking-tight">
            Dual<span className="text-blue-600">Care</span>
          </span>
        </Link>

        {/* ================= DESKTOP NAV ================= */}
        <div className="hidden md:flex items-center gap-6">
          <NavItem to="/" active={isActive("/")}>
            <Home size={18} />
            Home
          </NavItem>

          {/* GUEST VIEW: Show Join Now if not logged in */}
          {!token && (
            <Link
              to="/login"
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
            >
              <UserPlus size={18} />
              Join Now
            </Link>
          )}

          {/* PATIENT VIEW: Find Doctor */}
          {token && role === "patient" && (
            <NavItem to="/find-doctor" active={isActive("/find-doctor")}>
              <Stethoscope size={18} />
              Find Doctor
            </NavItem>
          )}

          {/* DOCTOR/ADMIN VIEW: Dashboard */}
          {token && (role === "admin" || role === "doctor") && (
            <NavItem
              to={dashboardPath}
              active={isActive("/doctor-dashboard") || isActive("/patient")}
            >
              <LayoutDashboard size={18} />
              Dashboard
            </NavItem>
          )}

          {/* LOGGED IN ACTIONS */}
          {token && (
            <div className="flex items-center gap-4 ml-6">
              <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full">
                <User size={14} className="text-blue-600" />
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">
                  {role}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="p-2 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-500 transition"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          )}
        </div>

        {/* ================= MOBILE NAV ================= */}
        <div className="flex md:hidden items-center gap-6">
          <IconNav to="/" active={isActive("/")}>
            <Home size={22} />
          </IconNav>

          {!token && (
            <Link to="/login" className="text-blue-600 font-bold text-sm">
              Join
            </Link>
          )}

          {token && role === "patient" && (
            <IconNav to="/find-doctor" active={isActive("/find-doctor")}>
              <Stethoscope size={22} />
            </IconNav>
          )}

          {token && (role === "admin" || role === "doctor") && (
            <IconNav
              to={dashboardPath}
              active={isActive("/doctor-dashboard") || isActive("/patient")}
            >
              <LayoutDashboard size={22} />
            </IconNav>
          )}

          {token && (
            <button
              onClick={handleLogout}
              className="text-slate-500 hover:text-red-500 transition"
            >
              <LogOut size={22} />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

const NavItem = ({ to, active, children }) => (
  <Link
    to={to}
    className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition ${
      active ? "text-blue-600" : "text-slate-600 hover:text-slate-900"
    }`}
  >
    {children}
    {active && (
      <span className="absolute -bottom-1 left-4 right-4 h-[2px] bg-blue-600 rounded-full" />
    )}
  </Link>
);

const IconNav = ({ to, active, children }) => (
  <Link
    to={to}
    className={`relative ${active ? "text-blue-600" : "text-slate-600"}`}
  >
    {children}
    {active && (
      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-blue-600 rounded-full" />
    )}
  </Link>
);

export default Navbar;