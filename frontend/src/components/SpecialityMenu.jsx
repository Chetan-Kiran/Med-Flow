import React from "react";
import { specialityData } from "../assets/assets";
import { Link } from "react-router-dom";

const SpecialityMenu = () => {
  return (
    <div
      id="speciality"
      className="flex flex-col items-center gap-4 py-20 text-slate-800 dark:text-slate-100"
    >
      <div className="text-center space-y-2 mb-4">
        <h2 className="text-3xl font-bold tracking-tight">
          Find by Speciality
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Simply browse through our extensive list of trusted doctors, schedule
          your appointment hassle-free.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 pt-4 w-full max-w-7xl px-4">
        {specialityData.map((item, index) => (
          <Link
            to={`/doctors/${item.speciality}`}
            onClick={() => window.scrollTo(0, 0)}
            className="group flex flex-col items-center p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-emerald-500/40 dark:hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1"
            key={index}
          >
            <div className="w-20 h-20 mb-4 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center p-3 group-hover:scale-105 transition-transform duration-300">
              <img
                className="w-14 h-14 object-contain"
                src={item.image}
                alt={item.speciality}
              />
            </div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 text-center group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              {item.speciality}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SpecialityMenu;
