import React, { useContext, useEffect, useState } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";
import {
  Stethoscope,
  GraduationCap,
  Clock,
  IndianRupee,
  MapPin,
  FileText,
  Edit3,
  Save,
  X,
  CheckCircle2,
} from "lucide-react";

const DoctorProfile = () => {
  const { dToken, profileData, setProfileData, getProfileData, backendUrl } =
    useContext(DoctorContext);
  const { currency } = useContext(AppContext);
  const [isEdit, setIsEdit] = useState(false);
  const [saving, setSaving] = useState(false);

  const updateProfile = async () => {
    try {
      setSaving(true);
      const updateData = {
        address: profileData.address,
        fees: Number(profileData.fees),
        about: profileData.about,
        available: profileData.available,
      };

      const { data } = await axios.post(
        backendUrl + "/api/doctor/update-profile",
        updateData,
        { headers: { dToken } },
      );

      if (data.success) {
        toast.success(data.message);
        setIsEdit(false);
        getProfileData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEdit(false);
    getProfileData();
  };

  useEffect(() => {
    if (dToken) {
      getProfileData();
    }
  }, [dToken]);

  return (
    profileData && (
      <div className="max-w-5xl mx-auto px-4 py-8 text-slate-800">
        {/* Page Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Practitioner Profile
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Manage your public clinic bio, consultation fees, address, and
              booking availability.
            </p>
          </div>

          {/* Top Action Buttons */}
          <div className="flex items-center gap-2.5">
            {isEdit ? (
              <>
                <button
                  onClick={handleCancelEdit}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-white hover:bg-slate-50 border border-slate-200 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
                <button
                  onClick={updateProfile}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 transition-all cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEdit(true)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 transition-all cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
                Edit Profile
              </button>
            )}
          </div>
        </div>

        {/* Main Profile Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-100 overflow-hidden">
          {/* Top Banner & Identity Section */}
          <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-slate-50/50">
            <img
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover object-top ring-2 ring-emerald-500/20 bg-emerald-50 shadow-sm flex-shrink-0"
              src={profileData.image}
              alt={profileData.name}
            />

            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {profileData.name}
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${profileData.available ? "bg-emerald-50 text-emerald-700 border border-emerald-200/70" : "bg-slate-100 text-slate-600 border border-slate-200"}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${profileData.available ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`}
                  ></span>
                  {profileData.available
                    ? "Accepting Appointments"
                    : "Currently Unavailable"}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200/80">
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                  {profileData.degree}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200/80">
                  <Stethoscope className="w-3.5 h-3.5 text-emerald-600" />
                  {profileData.speciality}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200/80">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  {profileData.experience}
                </span>
              </div>
            </div>
          </div>

          {/* Details Body */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* About Section */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                <FileText className="w-3.5 h-3.5 text-emerald-600" />
                Clinical Bio & Expertise
              </label>
              {isEdit ? (
                <textarea
                  onChange={(e) =>
                    setProfileData((prev) => ({
                      ...prev,
                      about: e.target.value,
                    }))
                  }
                  className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-700 leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all"
                  rows={5}
                  value={profileData.about}
                />
              ) : (
                <p className="text-sm text-slate-600 leading-relaxed bg-slate-50/60 p-4 rounded-xl border border-slate-100">
                  {profileData.about}
                </p>
              )}
            </div>

            {/* Fees & Address Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* Consultation Fee */}
              <div className="p-5 rounded-2xl border border-slate-200/70 bg-slate-50/40 space-y-2">
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <IndianRupee className="w-3.5 h-3.5 text-emerald-600" />
                  Consultation Fee
                </label>
                {isEdit ? (
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-sm font-semibold text-slate-500">
                      {currency}
                    </span>
                    <input
                      type="number"
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          fees: e.target.value,
                        }))
                      }
                      value={profileData.fees}
                      className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                    />
                  </div>
                ) : (
                  <p className="text-xl font-extrabold text-slate-900">
                    {currency} {profileData.fees}{" "}
                    <span className="text-xs font-normal text-slate-400">
                      / session
                    </span>
                  </p>
                )}
              </div>

              {/* Clinic Address */}
              <div className="p-5 rounded-2xl border border-slate-200/70 bg-slate-50/40 space-y-2">
                <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  Clinic Location
                </label>
                {isEdit ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="Address Line 1"
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          address: { ...prev.address, line1: e.target.value },
                        }))
                      }
                      value={profileData.address.line1}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                    />
                    <input
                      type="text"
                      placeholder="Address Line 2"
                      onChange={(e) =>
                        setProfileData((prev) => ({
                          ...prev,
                          address: { ...prev.address, line2: e.target.value },
                        }))
                      }
                      value={profileData.address.line2}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                    />
                  </div>
                ) : (
                  <div className="text-sm text-slate-700 font-medium leading-snug">
                    <p>{profileData.address.line1}</p>
                    <p className="text-slate-500">
                      {profileData.address.line2}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Availability Toggle Bar */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Live Booking Availability
                </p>
                <p className="text-xs text-slate-500">
                  {isEdit
                    ? "Toggle whether patients can currently book new slots with you."
                    : 'Click "Edit Profile" above to change your availability status.'}
                </p>
              </div>

              <label
                className={`relative inline-flex items-center ${isEdit ? "cursor-pointer" : "cursor-not-allowed opacity-75"}`}
              >
                <input
                  type="checkbox"
                  disabled={!isEdit}
                  onChange={() =>
                    isEdit &&
                    setProfileData((prev) => ({
                      ...prev,
                      available: !prev.available,
                    }))
                  }
                  checked={profileData.available}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default DoctorProfile;
