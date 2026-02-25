import { useState, useEffect } from "react";
import axios from "axios";
import {
  LayoutDashboard,
  Calendar,
  Users,
} from "lucide-react";

function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [appointments, setAppointments] = useState([]);

  // Fetch doctor appointments
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem("token");

        const { data } = await axios.get(
          "http://localhost:5000/api/appointments/doctor",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setAppointments(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchAppointments();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/appointments/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAppointments((prev) =>
        prev.map((appt) =>
          appt._id === id ? { ...appt, status } : appt
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const pendingCount = appointments.filter(
    (a) => a.status === "pending"
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">

      {/* ===== TOP NAV TABS ===== */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">

          <h1 className="text-lg sm:text-xl font-bold text-slate-800">
            Doctor Dashboard
          </h1>

          <div className="flex items-center gap-2 sm:gap-4">

            <TabButton
              active={activeTab === "overview"}
              onClick={() => setActiveTab("overview")}
              icon={<LayoutDashboard size={18} />}
              label="Overview"
            />

            <TabButton
              active={activeTab === "appointments"}
              onClick={() => setActiveTab("appointments")}
              icon={<Calendar size={18} />}
              label="Appointments"
              badge={pendingCount}
            />

            <TabButton
              active={activeTab === "patients"}
              onClick={() => setActiveTab("patients")}
              icon={<Users size={18} />}
              label="Patients"
            />
          </div>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <StatCard
              title="Total Requests"
              value={appointments.length}
              color="blue"
            />
            <StatCard
              title="Pending"
              value={pendingCount}
              color="yellow"
            />
            <StatCard
              title="Approved"
              value={
                appointments.filter(
                  (a) => a.status === "approved"
                ).length
              }
              color="green"
            />
          </div>
        )}

        {/* APPOINTMENTS */}
        {activeTab === "appointments" && (
          <div className="space-y-4">
            {appointments.length === 0 ? (
              <div className="bg-white p-8 rounded-xl shadow text-center text-slate-500">
                No appointment requests yet.
              </div>
            ) : (
              appointments.map((appt) => (
                <div
                  key={appt._id}
                  className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <h4 className="font-bold text-slate-800">
                      {appt.patient.name}
                    </h4>
                    <p className="text-sm text-slate-500">
                      {appt.date} • {appt.timeSlot}
                    </p>
                    <StatusPill status={appt.status} />
                  </div>

                  {appt.status === "pending" && (
                    <div className="flex gap-3">
                      <button
                        onClick={() =>
                          updateStatus(appt._id, "approved")
                        }
                        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(appt._id, "rejected")
                        }
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* PATIENTS */}
        {activeTab === "patients" && (
          <div className="bg-white p-8 rounded-xl shadow text-center text-slate-500">
            Patient management coming soon...
          </div>
        )}
      </main>
    </div>
  );
}

/* ===== COMPONENTS ===== */

const TabButton = ({ active, onClick, icon, label, badge }) => (
  <button
    onClick={onClick}
    className={`relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full text-sm font-semibold transition ${
      active
        ? "bg-blue-100 text-blue-600"
        : "text-slate-600 hover:bg-slate-100"
    }`}
  >
    {icon}
    <span className="hidden sm:inline">{label}</span>

    {badge > 0 && (
      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
        {badge}
      </span>
    )}
  </button>
);

const StatCard = ({ title, value, color }) => {
  const colors = {
    blue: "text-blue-600",
    yellow: "text-yellow-500",
    green: "text-green-600",
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition">
      <h3 className="text-slate-500 text-sm">{title}</h3>
      <p className={`text-3xl font-bold mt-2 ${colors[color]}`}>
        {value}
      </p>
    </div>
  );
};

const StatusPill = ({ status }) => {
  const styles = {
    pending: "bg-yellow-100 text-yellow-600",
    approved: "bg-green-100 text-green-600",
    rejected: "bg-red-100 text-red-600",
  };

  return (
    <span
      className={`inline-block mt-2 px-3 py-1 text-xs font-semibold rounded-full ${styles[status]}`}
    >
      {status}
    </span>
  );
};

export default DoctorDashboard;