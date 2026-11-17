import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "./context/AppContext";
import { assets } from "./assets/assets";
import RelatedDoctors from "./components/RelatedDoctors";
import axios from "axios";
import { toast } from "react-toastify";
import {
  ShieldCheck,
  Calendar,
  Clock,
  Award,
  Info,
  ArrowRight,
} from "lucide-react";

const Appointment = () => {
  const { docId } = useParams();
  const navigate = useNavigate();
  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } =
    useContext(AppContext);
  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  const fetchDocInfo = async () => {
    const doc = doctors.find((doc) => doc._id === docId);
    if (doc) {
      setDocInfo({ ...doc, slots_booked: doc.slots_booked || {} });
    }
  };

  const getAvailableSlots = () => {
    if (!docInfo) return;
    setDocSlots([]);

    const today = new Date();

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      const endTime = new Date(currentDate);
      endTime.setHours(21, 0, 0, 0);

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10,
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      const timeSlots = [];

      while (currentDate < endTime) {
        const formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        const day = currentDate.getDate();
        const month = currentDate.getMonth() + 1;
        const year = currentDate.getFullYear();
        const slotDate = `${day}_${month}_${year}`;
        const slotTime = formattedTime;

        const isSlotAvailable =
          !docInfo?.slots_booked?.[slotDate] ||
          !docInfo.slots_booked[slotDate].includes(slotTime);

        if (isSlotAvailable) {
          timeSlots.push({
            datetime: new Date(currentDate),
            time: formattedTime,
          });
        }

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      setDocSlots((prev) => [...prev, timeSlots]);
    }
  };

  const bookAppointment = async () => {
    if (!token) {
      toast.warning("Login to book appointment");
      return navigate("/login");
    }

    if (!slotTime) {
      toast.warning("Please select a time slot");
      return;
    }

    const date = docSlots[slotIndex][0].datetime;

    let day = date.getDate();
    let month = date.getMonth() + 1;
    let year = date.getFullYear();

    const slotDate = day + "_" + month + "_" + year;

    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        { docId, slotDate, slotTime },
        { headers: { token } },
      );
      if (data.success) {
        toast.success(data.message);
        getDoctorsData();
        navigate("/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (doctors.length > 0) {
      fetchDocInfo();
    }
  }, [doctors, docId]);

  useEffect(() => {
    if (docInfo) {
      getAvailableSlots();
    }
  }, [docInfo]);

  return (
    docInfo && (
      <div className="max-w-6xl mx-auto px-4 py-12 text-slate-800 dark:text-slate-100">
        {/* Doctor Details Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm flex flex-col lg:flex-row gap-8 items-start mb-12">
          <div className="w-full lg:w-80 flex-shrink-0">
            <img
              className="w-full h-80 object-cover object-top rounded-2xl ring-4 ring-emerald-500/10 shadow-md"
              src={docInfo.image}
              alt={docInfo.name}
            />
          </div>

          <div className="flex-1 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified Specialist
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
                {docInfo.name}
                <img
                  className="w-6 h-6 object-contain"
                  src={assets.verified_icon}
                  alt="Verified"
                />
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {docInfo.degree} - {docInfo.speciality}
              </span>
              <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />{" "}
                {docInfo.experience} Experience
              </span>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" /> About Doctor
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                {docInfo.about}
              </p>
            </div>

            <div className="pt-2 flex items-center justify-between bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Consultation Fee
              </span>
              <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                {currencySymbol} {docInfo.fees}
              </span>
            </div>
          </div>
        </div>

        {/* Booking Slots Section */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm mb-16 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />{" "}
              Select Booking Date
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Choose your preferred day for the appointment.
            </p>
          </div>

          {/* Days Scroll */}
          <div className="flex gap-3 items-center w-full overflow-x-scroll pb-2 scrollbar-none">
            {docSlots.length > 0 &&
              docSlots.map((item, index) => (
                <div
                  onClick={() => setSlotIndex(index)}
                  key={index}
                  className={`flex flex-col items-center justify-center py-4 px-5 min-w-[76px] rounded-2xl cursor-pointer transition-all border ${
                    slotIndex === index
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-500/20 scale-105"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-500/40"
                  }`}
                >
                  <span className="text-xs font-semibold uppercase">
                    {item[0] && daysOfWeek[item[0].datetime.getDay()]}
                  </span>
                  <span className="text-lg font-bold mt-0.5">
                    {item[0] && item[0].datetime.getDate()}
                  </span>
                </div>
              ))}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />{" "}
              Available Time Slots
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select an available time slot for your consultation.
            </p>
          </div>

          {/* Time Slots Scroll */}
          <div className="flex items-center gap-3 w-full overflow-x-scroll pb-2 scrollbar-none">
            {docSlots.length > 0 &&
              docSlots[slotIndex] &&
              docSlots[slotIndex].map((item, index) => (
                <button
                  onClick={() => setSlotTime(item.time)}
                  key={index}
                  className={`text-xs font-semibold px-5 py-3 rounded-xl cursor-pointer transition-all border ${
                    item.time === slotTime
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-500/20"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-500/40"
                  }`}
                >
                  {item.time.toLowerCase()}
                </button>
              ))}
          </div>

          {/* Book Button */}
          <div className="pt-4">
            <button
              onClick={bookAppointment}
              className="group inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-10 py-4 rounded-2xl text-sm transition-all shadow-sm hover:shadow w-full sm:w-auto"
            >
              <span>Book an appointment</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Related Doctors */}
        <div className="mt-16">
          <RelatedDoctors speciality={docInfo.speciality} docId={docId} />
        </div>
      </div>
    )
  );
};

export default Appointment;
