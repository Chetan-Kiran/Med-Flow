import React from "react";
import { assets } from "../assets/assets";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";

const Header = () => {
  return (
    <div className="relative overflow-hidden bg-[#F8FAFC] dark:bg-[#0F172A] rounded-3xl border border-slate-200 dark:border-slate-800 px-6 md:px-12 lg:px-20 py-12 lg:py-20 shadow-sm">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* --------- Header Left --------- */}
        <div className="lg:w-1/2 flex flex-col items-start gap-6">
          {/* Subtle Trust Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Verified Healthcare Professionals
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-slate-900 dark:text-white font-bold tracking-tight leading-[1.15]">
            Book Appointment <br />
            <span className="text-emerald-600 dark:text-emerald-400 font-normal italic font-serif">
              With Trusted
            </span>{" "}
            Doctors
          </h1>

          {/* Subtext & Profiles */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-slate-600 dark:text-slate-300 text-sm">
            <img
              className="w-28 object-cover rounded-full shadow-sm"
              src={assets.group_profiles}
              alt="Group profiles of trusted doctors"
            />
            <p className="leading-relaxed">
              Simply browse through our extensive list of trusted doctors,{" "}
              <br className="hidden sm:block" />
              schedule your appointment hassle-free.
            </p>
          </div>

          {/* CTA Button */}
          <a
            href="#speciality"
            className="group inline-flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-8 py-3.5 rounded-full transition-all duration-200 shadow-sm hover:shadow"
          >
            <span>Book appointment</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* --------- Header Right --------- */}
        <div className="lg:w-1/2 relative w-full flex justify-center">
          <div className="relative w-full max-w-md lg:max-w-none rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900">
            <img
              className="w-full h-auto object-cover"
              src={assets.header_img}
              alt="Trusted doctors healthcare team"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
