import ScrollReveal from "../components/ScrollReveal";
import { Link } from "react-router-dom";
import {
  Calendar,
  Users,
  ShieldCheck,
  ArrowRight,
  Star,
} from "lucide-react";

function Home() {
  return (
    <div className="bg-white overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative py-28 md:py-36 bg-gradient-to-b from-slate-50 via-white to-white">

        {/* Background Glow */}
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-blue-500/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px]" />

        <div className="relative max-w-6xl mx-auto px-6 text-center">

          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-10">
            <Star size={14} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-semibold text-slate-600 tracking-wider uppercase">
              Trusted by 500+ Clinics Worldwide
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 leading-tight mb-8">
            The future of <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              digital healthcare
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-12">
            Manage appointments, patients, and clinic workflows in one seamless,
            secure platform built for modern healthcare.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              to="/find-doctor"
              className="group bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-4 rounded-2xl font-semibold shadow-xl hover:shadow-blue-200 transition-all duration-300 flex items-center gap-2"
            >
              Find a Doctor
              <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
            </Link>

            <Link
              to="/register"
              className="px-10 py-4 rounded-2xl font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
            >
              Start Free Trial
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-10">
            <Stat number="99.99%" label="Platform Uptime" />
            <Stat number="15k+" label="Active Patients" />
            <Stat number="24/7" label="Live Support" />
            <Stat number="256-bit" label="Encryption" />
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <ScrollReveal>
        <section className="py-24 md:py-32 bg-white">
          <div className="max-w-6xl mx-auto px-6 text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Everything your clinic needs
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              Built with precision, security, and performance in mind.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
            <FeatureCard
              icon={<Calendar size={26} />}
              title="Smart Scheduling"
              desc="AI-powered booking to prevent conflicts and maximize availability."
              gradient="from-blue-500 to-indigo-500"
            />
            <FeatureCard
              icon={<Users size={26} />}
              title="Patient Management"
              desc="Access appointment history and medical insights instantly."
              gradient="from-emerald-500 to-teal-500"
            />
            <FeatureCard
              icon={<ShieldCheck size={26} />}
              title="Enterprise Security"
              desc="Advanced encryption ensures total data privacy compliance."
              gradient="from-purple-500 to-pink-500"
            />
          </div>
        </section>
      </ScrollReveal>

      {/* ================= HOW IT WORKS ================= */}
      <ScrollReveal>
        <section className="py-24 md:py-32 bg-blue-100">
          <div className="max-w-5xl mx-auto px-6 text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Simple 3-step workflow
            </h2>
            <p className="text-slate-600">
              Start booking in under 2 minutes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto px-6  ">
            <Step number="01" title="Find a Doctor"   />
            <Step number="02" title="Choose Time Slot" />
            <Step number="03" title="Get Confirmation" />
          </div>
        </section>
      </ScrollReveal>

      {/* ================= FINAL CTA ================= */}
      <ScrollReveal>
        <section className="px-6 py-24 md:py-32">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-slate-900 to-slate-800 rounded-[40px] p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">

            <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px]" />

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to modernize your clinic?
            </h2>

            <p className="text-slate-400 mb-10 max-w-xl mx-auto">
              Join hundreds of healthcare providers transforming patient care.
            </p>

            <Link
              to="/register"
              className="inline-block bg-white text-slate-900 px-10 py-4 rounded-2xl font-semibold hover:bg-slate-100 transition"
            >
              Create Free Account
            </Link>
          </div>
        </section>
      </ScrollReveal>

    </div>
  );
}

/* ================= COMPONENTS ================= */

function FeatureCard({ icon, title, desc, gradient }) {
  return (
    <div className="relative group p-8 md:p-10 rounded-3xl border border-slate-100 bg-gradient-to-b from-white to-slate-50 hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 overflow-hidden">

      <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-r ${gradient} opacity-10 rounded-full blur-3xl`} />

      <div className={`relative w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-r ${gradient} text-white shadow-lg group-hover:scale-110 transition duration-300`}>
        {icon}
      </div>

      <h3 className="text-xl font-bold text-slate-900 mb-3">
        {title}
      </h3>

      <p className="text-slate-500 text-sm leading-relaxed">
        {desc}
      </p>
    </div>
  );
}

function Stat({ number, label }) {
  return (
    <div className="text-center">
      <p className="text-3xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
        {number}
      </p>
      <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-2">
        {label}
      </p>
    </div>
  );
}

function Step({ number, title }) {
  return (
    <div className="relative bg-gradient-to-b from-white to-slate-50 p-8 md:p-10 rounded-3xl border border-slate-100 shadow-lg text-center hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 overflow-hidden">

      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-md">
        {number}
      </div>

      <h3 className="text-lg font-semibold text-slate-900">
        {title}
      </h3>
    </div>
  );
}

export default Home;