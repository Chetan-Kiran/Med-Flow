import React, { useEffect, useContext } from "react";
import { AdminContext } from "../../context/AdminContext";
import { Stethoscope, UserX, CheckCircle2, ShieldAlert } from "lucide-react";

const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors, changeAvailability } =
    useContext(AdminContext);

  useEffect(() => {
    if (aToken) {
      getAllDoctors();
    }
  }, [aToken]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 text-slate-800">
      {/* Page Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Practitioner Roster
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage active medical specialists and toggle live availability
            status across MedFlow.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-xs font-semibold self-start sm:self-auto">
          <span>Total Specialists: {doctors.length}</span>
        </div>
      </div>

      {/* Doctors Grid */}
      {doctors.length === 0 ? (
        <div className="py-20 text-center bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-100">
          <Stethoscope className="w-12 h-12 text-slate-300 mx-auto mb-3 opacity-50" />
          <h3 className="text-base font-bold text-slate-700">
            No Specialists Registered
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Newly added doctors will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {doctors.map((item, index) => (
            <div
              className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xl shadow-slate-100 hover:border-emerald-300 hover:-translate-y-1 transition-all duration-300 flex flex-col group"
              key={item._id || index}
            >
              {/* Doctor Image Container */}
              <div className="relative bg-slate-100 overflow-hidden h-56">
                <img
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  src={item.image}
                  alt={item.name}
                />
                <div className="absolute top-3 right-3">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md shadow-sm ${item.available ? "bg-emerald-500/90 text-white" : "bg-slate-900/70 text-slate-200"}`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${item.available ? "bg-white animate-pulse" : "bg-slate-400"}`}
                    ></span>
                    {item.available ? "Active" : "Offline"}
                  </span>
                </div>
              </div>

              {/* Doctor Info */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-slate-900 font-bold text-base tracking-tight">
                    {item.name}
                  </h3>
                  <p className="text-xs font-medium text-emerald-600 mt-0.5">
                    {item.speciality}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                    {item.degree} • {item.experience}
                  </p>
                </div>

                {/* Availability Toggle Box */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600">
                    Accepting Patients
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      onChange={() => changeAvailability(item._id)}
                      checked={item.available}
                      className="sr-only peer"
                    />
                    <div className='w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600'></div>
                  </label>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DoctorsList;
