import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { User, Star, Search } from "lucide-react";

function FindDoctor() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/users/doctors",
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        setDoctors(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchDoctors();
  }, []);

  // Filter logic
  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch = doc.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      doc.specialization === filter;

    return matchesSearch && matchesFilter;
  });

  const specializations = [
    "All",
    ...new Set(doctors.map((d) => d.specialization || "General"))
  ];

return (
  <div className="bg-gradient-to-br from-blue-50 via-white to-blue-100 pt-10 pb-12 px-4 sm:px-6">

    {/* Title */}
    <div className="max-w-6xl mx-auto mb-8 text-center">
      <h1 className="text-3xl md:text-4xl font-black text-slate-900">
        Find Your Doctor
      </h1>
      <p className="text-slate-500 mt-2 text-sm md:text-base">
        Book appointments with top healthcare professionals
      </p>
    </div>

    {/* Search + Filter */}
    <div className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row gap-4 justify-between">

      {/* Search */}
      <div className="relative w-full md:w-1/2">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          size={18}
        />
        <input
          type="text"
          placeholder="Search doctor by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* Filter */}
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
      >
        {specializations.map((spec, index) => (
          <option key={index} value={spec}>
            {spec}
          </option>
        ))}
      </select>
    </div>

    {/* Doctor Cards */}
    <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredDoctors.map((doc) => (
        <div
          key={doc._id}
          className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition border border-slate-100"
        >
          <div className="flex flex-col items-center text-center">

            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-blue-100 shadow">
              {doc.image ? (
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-blue-100">
                  <User className="text-blue-600" size={28} />
                </div>
              )}
            </div>

            <h3 className="mt-3 text-lg font-bold text-slate-900">
              {doc.name}
            </h3>

            <p className="text-blue-600 font-medium text-sm mt-1">
              {doc.specialization || "General Physician"}
            </p>

            <p className="text-xs text-slate-500 mt-1">
              {doc.experience || "5+ Years Experience"}
            </p>

            <div className="flex items-center gap-1 mt-2 text-yellow-500">
              <Star size={14} fill="currentColor" />
              <span className="text-xs font-semibold text-slate-700">
                {doc.rating || "4.5"}
              </span>
            </div>

            <span className="mt-2 px-2.5 py-0.5 text-[10px] rounded-full bg-green-100 text-green-600 font-medium">
              Available Today
            </span>
          </div>

          <button
            onClick={() =>
              navigate("/book", { state: { doctor: doc } })
            }
            className="mt-5 w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition text-sm"
          >
            View & Book
          </button>
        </div>
      ))}
    </div>

    {filteredDoctors.length === 0 && (
      <div className="text-center mt-10 text-slate-500 text-sm">
        No doctors found.
      </div>
    )}
  </div>
);
}

export default FindDoctor;