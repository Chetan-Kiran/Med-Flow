import React, { useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import {
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  CreditCard,
  Banknote,
  CalendarX2,
  Check,
  X,
} from "lucide-react";

const DoctorAppointments = () => {
  const {
    dToken,
    appointments,
    getAppointments,
    cancelAppointment,
    completeAppointment,
  } = useContext(DoctorContext);
  const { slotDateFormat, calculateAge, currency } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getAppointments();
    }
  }, [dToken]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 text-slate-800">
      {/* Page Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Patient Appointments
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Review upcoming consultations, verify payment modes, and update
            appointment statuses.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-xs font-semibold self-start sm:self-auto">
          <span>Scheduled: {appointments.length}</span>
        </div>
      </div>

      {/* Appointments Table Container */}
      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-100 overflow-hidden">
        {/* Table Header (Desktop) */}
        <div className="hidden lg:grid grid-cols-[0.5fr_2.5fr_1.2fr_0.8fr_2.4fr_1fr_1.5fr] items-center py-4 px-6 bg-slate-50/80 border-b border-slate-200/80 text-xs font-bold uppercase tracking-wider text-slate-500">
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p className="text-right">Status / Action</p>
        </div>

        {/* Table Body */}
        <div className="max-h-[75vh] overflow-y-auto divide-y divide-slate-100">
          {appointments.length === 0 ? (
            <div className="py-16 text-center">
              <CalendarX2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-700">
                No Appointments Yet
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Your patient consultation schedule will appear here once booked.
              </p>
            </div>
          ) : (
            appointments.map((item, index) => (
              <div
                key={item._id || index}
                className="flex flex-col lg:grid lg:grid-cols-[0.5fr_2.5fr_1.2fr_0.8fr_2.4fr_1fr_1.5fr] items-start lg:items-center gap-3 lg:gap-0 py-4 px-6 text-sm text-slate-600 hover:bg-slate-50/70 transition-colors"
              >
                {/* Index */}
                <p className="hidden lg:block font-medium text-slate-400">
                  {index + 1}
                </p>

                {/* Patient Info */}
                <div className="flex items-center gap-3">
                  <img
                    src={item.userData.image}
                    className="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-200 bg-slate-100"
                    alt={item.userData.name}
                  />
                  <div>
                    <p className="font-semibold text-slate-900">
                      {item.userData.name}
                    </p>
                    <p className="text-xs text-slate-400 lg:hidden">
                      Age: {calculateAge(item.userData.dob)}
                    </p>
                  </div>
                </div>

                {/* Payment Method Badge */}
                <div>
                  {item.payment ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                      <CreditCard className="w-3.5 h-3.5" />
                      Online
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200/80">
                      <Banknote className="w-3.5 h-3.5" />
                      Cash
                    </span>
                  )}
                </div>

                {/* Age */}
                <p className="hidden lg:block text-slate-600 font-medium">
                  {calculateAge(item.userData.dob)}
                </p>

                {/* Date & Time */}
                <div className="flex flex-col gap-0.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                    {slotDateFormat(item.slotDate)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {item.slotTime}
                  </span>
                </div>

                {/* Fees */}
                <p className="font-bold text-slate-800">
                  {currency}
                  {item.amount}
                </p>

                {/* Status / Action Buttons */}
                <div className="w-full lg:w-auto flex justify-end">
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
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorAppointments;
