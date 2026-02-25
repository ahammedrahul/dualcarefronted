import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Calendar,
  Clock,
  User,
  CheckCircle,
  X,
} from "lucide-react";

function BookingPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const doctor = state?.doctor;

  const [date, setDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const token = localStorage.getItem("token");

  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
  ];

  const handleBooking = async () => {
    if (!date || !selectedSlot) return;

    try {
      setLoading(true);

      await axios.post(
        "http://localhost:5000/api/appointments",
        {
          doctor: doctor._id,
          department: doctor.specialization,
          date,
          timeSlot: selectedSlot,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setShowSuccess(true);
      setDate("");
      setSelectedSlot("");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!doctor) {
    return (
      <div className="text-center mt-20 text-slate-500">
        No doctor selected.
      </div>
    );
  }

  return (
    <>
      {/* ================= MAIN SECTION ================= */}
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 py-10 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-6 sm:p-10">

          {/* DOCTOR INFO */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8 text-center sm:text-left">
            <div className="w-24 h-24 sm:w-20 sm:h-20 rounded-full overflow-hidden border-4 border-blue-100">
              {doctor.image ? (
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-blue-100">
                  <User className="text-blue-600" size={32} />
                </div>
              )}
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {doctor.name}
              </h2>
              <p className="text-blue-600 font-semibold">
                {doctor.specialization}
              </p>
            </div>
          </div>

          {/* DATE PICKER */}
          <div className="mb-6">
            <label className="block mb-2 font-semibold text-slate-700">
              Select Date
            </label>
            <div className="relative">
              <Calendar
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          {/* TIME SLOTS */}
          <div className="mb-8">
            <label className="block mb-3 font-semibold text-slate-700">
              Select Time Slot
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {timeSlots.map((slot, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedSlot(slot)}
                  className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl border text-sm sm:text-base transition ${
                    selectedSlot === slot
                      ? "bg-blue-600 text-white border-blue-600 shadow-md"
                      : "bg-white hover:bg-blue-50 border-slate-200"
                  }`}
                >
                  <Clock size={16} />
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* CONFIRM BUTTON */}
          <button
            onClick={handleBooking}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-2xl font-semibold shadow-lg hover:opacity-90 transition flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <CheckCircle size={18} />
            {loading ? "Booking..." : "Confirm Appointment"}
          </button>
        </div>
      </div>

      {/* ================= SUCCESS POPUP ================= */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center z-50">

          {/* Bottom Sheet on Mobile */}
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 text-center shadow-2xl animate-slideUp">

            <button
              onClick={() => {
                setShowSuccess(false);
                navigate("/patient");
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-red-500"
            >
              <X size={20} />
            </button>

            <div className="flex justify-center mb-4 text-green-600">
              <CheckCircle size={50} />
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              Appointment Request Sent!
            </h3>

            <p className="text-sm sm:text-base text-slate-500">
              Your appointment request has been sent successfully.
              Please wait for doctor confirmation.
            </p>

            <button
              onClick={() => {
                setShowSuccess(false);
                navigate("/patient");
              }}
              className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default BookingPage;