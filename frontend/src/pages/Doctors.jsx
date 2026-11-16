import React, { useContext, useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { Filter, ChevronRight, Stethoscope } from "lucide-react";

const Doctors = () => {
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const navigate = useNavigate();

  const { doctors } = useContext(AppContext);

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter((doc) => doc.speciality === speciality));
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality]);

  const specialitiesList = [
    "General physician",
    "Gynecologist",
    "Dermatologist",
    "Pediatricians",
    "Neurologist",
    "Gastroenterologist",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 text-slate-800 dark:text-slate-100">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight mb-2">
          Browse Specialists
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Find and schedule appointments with our extensive list of trusted
          medical experts.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-start gap-8">
        {/* Mobile Filter Toggle Button */}
        <button
          onClick={() => setShowFilter(!showFilter)}
          className={`flex items-center gap-2 py-2.5 px-4 rounded-xl border text-sm font-semibold transition-all lg:hidden ${showFilter ? "bg-emerald-600 text-white border-emerald-600" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 shadow-sm"}`}
        >
          <Filter className="w-4 h-4" />{" "}
          {showFilter ? "Hide Filters" : "Filter by Speciality"}
        </button>

        {/* Sidebar Filters */}
        <div
          className={`w-full lg:w-64 flex-shrink-0 flex-col gap-2 text-sm ${showFilter ? "flex" : "hidden lg:flex"}`}
        >
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 px-1">
            Specialities
          </p>
          {specialitiesList.map((spec, idx) => {
            const isSelected = speciality === spec;
            return (
              <div
                key={idx}
                onClick={() => {
                  if (isSelected) {
                    navigate(
                      "/doctors",
                    );
                  } else {
                    navigate(`/doctors/${spec}`);
                  }
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-all cursor-pointer font-medium ${isSelected ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 shadow-sm" : "bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700"}`}
              >
                <span>{spec}</span>
                <ChevronRight
                  className={`w-4 h-4 transition-transform ${isSelected ? "rotate-90 text-emerald-600 dark:text-emerald-400" : "text-slate-400"}`}
                />
              </div>
            );
          })}
        </div>

        {/* Doctors Grid */}
        <div className="flex-1 w-full">
          {filterDoc.length === 0 ? (
            <div className="text-center py-20 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
              <Stethoscope className="w-12 h-12 text-slate-400 mx-auto mb-3 opacity-50" />
              <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300">
                No doctors found
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Try selecting a different speciality filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filterDoc.map((item, index) => (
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
                      className="w-full h-56 object-cover object-top group-hover:scale-105 transition-transform duration-500"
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
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
