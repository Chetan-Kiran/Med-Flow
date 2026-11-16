import React from "react";
import { assets } from "../assets/assets";
import { ShieldCheck, Zap, Clock, UserCheck, HeartPulse } from "lucide-react";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 text-slate-800 dark:text-slate-100">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-medium mb-4">
          <ShieldCheck className="w-4 h-4" /> About Appointy
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Dedicated to Your{" "}
          <span className="text-emerald-600 dark:text-emerald-400 font-normal italic font-serif">
            Health & Care
          </span>
        </h1>
      </div>

      {/* Main Story Section */}
      <div className="grid lg:grid-cols-12 gap-12 items-center mb-20">
        <div className="lg:col-span-5 relative">
          <div className="absolute inset-0 bg-emerald-600/5 dark:bg-emerald-500/10 rounded-3xl -rotate-1"></div>
          <img
            className="relative w-full rounded-3xl object-cover shadow-sm border border-slate-200/80 dark:border-slate-800"
            src={assets.about_image}
            alt="Healthcare professionals team"
          />
        </div>

        <div className="lg:col-span-7 space-y-6 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
          <p className="text-lg font-medium text-slate-800 dark:text-slate-200">
            Welcome to MedFlow, your trusted partner in managing your healthcare
            needs conveniently and efficiently.
          </p>
          <p>
            At MedFlow, we understand the challenges individuals face when it
            comes to scheduling doctor appointments and managing their health
            records. We are committed to excellence in healthcare technology,
            continuously striving to enhance our platform and deliver superior
            service.
          </p>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
              Our Vision
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Our vision at MedFlow is to create a seamless healthcare
              experience for every user. We aim to bridge the gap between
              patients and healthcare providers, making it easier for you to
              access the care you need, when you need it.
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose Us Header */}
      <div className="text-center max-w-xl mx-auto mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
          Why Choose{" "}
          <span className="text-emerald-600 dark:text-emerald-400">
            MedFlow
          </span>
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Built from the ground up for modern patients and trusted medical
          professionals.
        </p>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid sm:grid-cols-3 gap-6 mb-16">
        <div className="group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 shadow-sm hover:border-emerald-500/40 dark:hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
            Efficiency
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Streamlined appointment scheduling designed to fit effortlessly into
            your busy lifestyle.
          </p>
        </div>

        <div className="group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 shadow-sm hover:border-emerald-500/40 dark:hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
            <UserCheck className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
            Convenience
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Instant access to a verified network of trusted healthcare
            professionals right in your local area.
          </p>
        </div>

        <div className="group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 shadow-sm hover:border-emerald-500/40 dark:hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
            <HeartPulse className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
            Personalization
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Tailored recommendations and timely reminders to help you stay
            firmly on top of your health.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
