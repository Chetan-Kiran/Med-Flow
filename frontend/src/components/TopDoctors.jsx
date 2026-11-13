import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  return (
    <div className="flex flex-col items-center gap-4 my-20 text-slate-800 dark:text-slate-100 md:mx-10">
      <div className="text-center space-y-2 mb-4">
        <h2 className="text-3xl font-bold tracking-tight">
          Top Doctors to Book
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Simply browse through our extensive list of trusted doctors.
        </p>
      </div>

      {/* Fixed grid classes from grid-cols-auto to a responsive Tailwind grid */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-4 px-4 sm:px-0 max-w-7xl">
        {doctors &&
          doctors.slice(0, 10).map((item, index) => (
            <div
              onClick={() => {
                navigate(`/appointment/${item._id}`);
                window.scrollTo(0, 0);
              }}
              className="group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-1.5 transition-all duration-300 shadow-sm hover:shadow-md"
              key={index}
            >
              <div className="bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                  className="w-full h-52 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  src={item.image}
                  alt={item.name}
                />
              </div>

              <div className="p-5 space-y-2">
                <div
                  className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium ${item.available ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${item.available ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`}
                  ></span>
                  {item.available ? "Available" : "Not Available"}
                </div>

                <h3 className="text-slate-900 dark:text-white text-base font-bold tracking-tight">
                  {item.name}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">
                  {item.speciality}
                </p>
              </div>
            </div>
          ))}
      </div>

      <button
        onClick={() => {
          navigate("/doctors");
          window.scrollTo(0, 0);
        }}
        className="mt-10 px-8 py-3.5 rounded-full border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 text-sm font-semibold transition-all shadow-sm"
      >
        Explore more doctors
      </button>
    </div>
  );
};

export default TopDoctors;
