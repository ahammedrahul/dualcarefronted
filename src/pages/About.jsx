import { CheckCircle, Users, Award, ShieldCheck } from "lucide-react";

function About() {
  const stats = [
    { icon: <Users size={24} />, label: "Happy Patients", value: "50k+" },
    { icon: <Award size={24} />, label: "Expert Doctors", value: "1,200+" },
    { icon: <ShieldCheck size={24} />, label: "Years Experience", value: "12+" },
  ];

  return (
    <div className="pt-28 pb-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Mission Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Our Mission</span>
            <h2 className="text-5xl font-black text-slate-900 mt-4 mb-6 leading-tight">
              Revolutionizing healthcare for everyone, everywhere.
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              MediTrack was founded on a simple premise: healthcare should be accessible, transparent, and digital-first. We connect patients with the world's best medical professionals through a seamless, secure platform.
            </p>
            <ul className="space-y-4">
              {["Verified Medical Professionals", "24/7 Virtual Support", "Secure Digital Records"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-800 font-semibold">
                  <CheckCircle className="text-green-500" size={20} /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800" 
              alt="Medical Team" 
              className="relative z-10 rounded-3xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500" 
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {stats.map((stat, i) => (
            <div key={i} className="bg-slate-50 p-10 rounded-3xl text-center border border-slate-100">
              <div className="inline-flex p-3 bg-white rounded-2xl text-blue-600 shadow-sm mb-4">
                {stat.icon}
              </div>
              <h4 className="text-4xl font-black text-slate-900 mb-2">{stat.value}</h4>
              <p className="text-slate-500 font-medium uppercase tracking-wide text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-blue-600 rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-black mb-6">Ready to prioritize your health?</h3>
            <button className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-slate-100 transition-all active:scale-95 shadow-xl">
              Join MediTrack Today
            </button>
          </div>
          {/* Abstract circles for decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
        </div>
      </div>
    </div>
  );
}

export default About;