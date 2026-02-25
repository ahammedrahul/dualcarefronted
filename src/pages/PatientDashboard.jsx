import { useEffect, useState } from "react";
import axios from "axios";
import {
  Calendar,
  Clock,
  User,
  Activity,
  CheckCircle,
  XCircle,
  AlertCircle,
  Trash2,
} from "lucide-react";

function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState("all");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/appointments/patient",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setAppointments(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  /* ================= CANCEL FUNCTION ================= */
  const cancelAppointment = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/appointments/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Remove instantly from UI
      setAppointments((prev) =>
        prev.filter((a) => a._id !== id)
      );
    } catch (error) {
      console.error(error);
    }
  };

  /* ================= FILTER LOGIC ================= */
  const filteredAppointments =
    filter === "all"
      ? appointments
      : appointments.filter((a) => a.status === filter);

  /* ================= STATUS STYLES ================= */
  const statusColor = (status) => {
    if (status === "approved")
      return "bg-green-100 text-green-600";
    if (status === "rejected")
      return "bg-red-100 text-red-600";
    return "bg-yellow-100 text-yellow-600";
  };

  /* ================= COUNTS ================= */
  const total = appointments.length;
  const confirmed = appointments.filter((a) => a.status === "approved").length;
  const pending = appointments.filter((a) => a.status === "pending").length;
  const rejected = appointments.filter((a) => a.status === "rejected").length;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-black text-slate-900">
          My Appointments
        </h1>
        <p className="text-slate-500 mt-2">
          Track and manage your medical bookings
        </p>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        <SummaryCard icon={<Activity />} label="Total" value={total} color="blue" />
        <SummaryCard icon={<CheckCircle />} label="Confirmed" value={confirmed} color="green" />
        <SummaryCard icon={<AlertCircle />} label="Pending" value={pending} color="yellow" />
        <SummaryCard icon={<XCircle />} label="Rejected" value={rejected} color="red" />
      </div>

      {/* FILTER TABS */}
      <div className="flex flex-wrap gap-3 mb-8">
        <FilterButton label="All" value="all" filter={filter} setFilter={setFilter} />
        <FilterButton label="Confirmed" value="approved" filter={filter} setFilter={setFilter} />
        <FilterButton label="Pending" value="pending" filter={filter} setFilter={setFilter} />
        <FilterButton label="Rejected" value="rejected" filter={filter} setFilter={setFilter} />
      </div>

      {/* APPOINTMENTS */}
      {filteredAppointments.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center shadow-sm">
          <Activity className="mx-auto text-slate-300 mb-4" size={40} />
          <p className="text-slate-500 font-medium">
            No appointments found.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {filteredAppointments.map((a) => (
            <div
              key={a._id}
              className="relative bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Status Badge */}
              <span
                className={`absolute top-5 right-5 px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wide ${statusColor(
                  a.status
                )}`}
              >
                {a.status}
              </span>

              {/* Doctor Info */}
              <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2 mb-6">
                <User size={18} />
                {a.doctor?.name}
              </h2>

              {/* Details */}
              <div className="space-y-3 text-slate-600 mb-6">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{a.date}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>{a.timeSlot}</span>
                </div>
              </div>

              {/* CANCEL BUTTON (Only for Pending) */}
              {a.status === "pending" && (
                <button
                  onClick={() => cancelAppointment(a._id)}
                  className="flex items-center gap-2 text-sm px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition"
                >
                  <Trash2 size={16} />
                  Cancel Appointment
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* SUMMARY CARD */
function SummaryCard({ icon, label, value, color }) {
  const colorMap = {
    blue: "from-blue-500 to-indigo-500",
    green: "from-green-500 to-emerald-500",
    yellow: "from-yellow-400 to-orange-400",
    red: "from-red-500 to-pink-500",
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition">
      <div className={`w-10 h-10 flex items-center justify-center rounded-xl text-white bg-gradient-to-r ${colorMap[color]} mb-4`}>
        {icon}
      </div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-2xl font-black text-slate-900">{value}</p>
    </div>
  );
}

/* FILTER BUTTON */
function FilterButton({ label, value, filter, setFilter }) {
  const active = filter === value;

  return (
    <button
      onClick={() => setFilter(value)}
      className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
        active
          ? "bg-blue-600 text-white shadow-md"
          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
      }`}
    >
      {label}
    </button>
  );
}

export default PatientDashboard;