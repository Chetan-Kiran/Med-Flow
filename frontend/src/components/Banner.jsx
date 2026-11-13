import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-[#0b0f19] rounded-3xl border border-slate-800/80 px-6 sm:px-10 md:px-14 lg:px-16 my-20 md:mx-10 shadow-xl">
      {/* Background Glow Accents */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 flex items-center justify-between">
        {/* ------- Left Side ------- */}
        <div className="flex-1 py-12 sm:py-16 md:py-20 lg:py-24">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wide uppercase mb-6">
            <ShieldCheck className="w-4 h-4" /> Get Started Today
          </div>

          <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
            <p>Book Appointment</p>
            <p className="mt-2 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              With 100+ Trusted Doctors
            </p>
          </div>

          <button
            onClick={() => {
              navigate("/login");
              window.scrollTo(0, 0);
            }}
            className="group inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-8 py-4 rounded-2xl mt-8 transition-all duration-300 shadow-lg shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Create account</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* ------- Right Side ------- */}
        <div className="hidden md:block md:w-1/2 lg:w-[400px] relative flex justify-end">
          <img
            className="w-full max-w-sm object-contain transform translate-y-4"
            src={assets.appointment_img}
            alt="Doctor appointment preview"
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;
