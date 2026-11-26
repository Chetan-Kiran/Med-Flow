import React, { useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import {
  IndianRupee,
  Calendar,
  Users,
  Clock,
  XCircle,
  CheckCircle2,
  ListOrdered,
  Check,
  X,
} from "lucide-react";

const DoctorDashboard = () => {
  const {
    dToken,
    dashData,
    getDashData,
    cancelAppointment,
    completeAppointment,
  } = useContext(DoctorContext);
  const { slotDateFormat, currency } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getDashData();
    }
  }, [dToken]);

  return (
    dashData && (
      <div className="max-w-7xl mx-auto px-4 py-8 text-slate-800 space-y-8">
        {/* Page Title */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Doctor Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Summary of consultation earnings, total patient volume, and recent
            appointment activity.
          </p>
        </div>

        {/* Top Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Earnings Stat Card */}
          <div className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-100 hover:border-emerald-300 transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <IndianRupee className="w-7 h-7" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {currency} {dashData.earnings}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-0.5">
                Total Earnings
              </p>
            </div>
          </div>

          {/* Appointments Stat Card */}
          <div className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-100 hover:border-emerald-300 transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Calendar className="w-7 h-7" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {dashData.appointments}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-0.5">
                Appointments
              </p>
            </div>
          </div>

          {/* Patients Stat Card */}
          <div className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-100 hover:border-emerald-300 transition-all group sm:col-span-2 lg:col-span-1">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users className="w-7 h-7" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {dashData.patients}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-0.5">
                Unique Patients
              </p>
            </div>
          </div>
        </div>

        {/* Latest Bookings Section */}
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-100 overflow-hidden">
          {/* Section Header */}
          <div className="flex items-center gap-3 px-6 py-4 bg-slate-50/80 border-b border-slate-200/80">
            <div className="w-8 h-8 rounded-xl bg-emerald-100/70 text-emerald-700 flex items-center justify-center">
              <ListOrdered className="w-4 h-4" />
            </div>
            <h2 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
              Latest Bookings
            </h2>
          </div>

          {/* Bookings List */}
          <div className="divide-y divide-slate-100">
            {dashData.latestAppointments.slice(0, 5).map((item, index) => (
              <div
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 py-4 hover:bg-slate-50/70 transition-colors"
                key={item._id || index}
              >
                <div className="flex items-center gap-4">
                  <img
                    className="rounded-xl w-12 h-12 object-cover ring-1 ring-slate-200 bg-slate-100"
                    src={item.userData.image}
                    alt={item.userData.name}
                  />
                  <div>
                    <p className="text-slate-900 font-semibold text-sm">
                      {item.userData.name}
                    </p>
                    <p className="text-xs text-slate-500 font-medium mt-0.5 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      Booking on {slotDateFormat(item.slotDate)} at{" "}
                      {item.slotTime}
                    </p>
                  </div>
                </div>

                {/* Status / Action Buttons */}
                <div>
                  {item.cancelled ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-600 border border-rose-200/70">
                      <XCircle className="w-3.5 h-3.5" />
                      Cancelled
                    </span>
                  ) : item.isCompleted ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Completed
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => cancelAppointment(item._id)}
                        title="Cancel Appointment"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50/80 hover:bg-rose-100 border border-rose-200/60 transition-all cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        Cancel
                      </button>
                      <button
                        onClick={() => completeAppointment(item._id)}
                        title="Mark as Completed"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-emerald-700 bg-emerald-50/80 hover:bg-emerald-100 border border-emerald-200/70 transition-all cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Complete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  );
};

export default DoctorDashboard;
