import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import FindDoctor from "./pages/FindDoctor";
import BookingPage from "./pages/BookingPage";
import About from "./pages/About";

import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow px-4">
        <Routes>

          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/services" element={<FindDoctor />} />
          <Route path="/find-doctor" element={<FindDoctor />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/about" element={<About />} />

          {/* PATIENT DASHBOARD */}
          <Route
            path="/patient"
            element={
              <ProtectedRoute role="patient">
                <PatientDashboard />
              </ProtectedRoute>
            }
          />

          {/* DOCTOR DASHBOARD */}
          <Route
            path="/doctor-dashboard"
            element={
              <ProtectedRoute role="admin">
                <DoctorDashboard />
              </ProtectedRoute>
            }
          />

          {/* 404 PAGE */}
          <Route
            path="*"
            element={
              <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                <h1 className="text-7xl font-black text-slate-200">404</h1>
                <p className="text-slate-500 font-medium mt-4">
                  Oops! Page not found.
                </p>
                <button
                  onClick={() => (window.location.href = "/")}
                  className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                >
                  Go Home
                </button>
              </div>
            }
          />

        </Routes>
      </main>
    </div>
  );
}

export default App;