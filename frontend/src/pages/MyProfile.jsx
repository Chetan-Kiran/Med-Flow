import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Camera,
  Edit3,
  Save,
  ShieldCheck,
} from "lucide-react";

const MyProfile = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(false);

  const { token, backendUrl, userData, setUserData, loadUserProfileData } =
    useContext(AppContext);

  const updateUserProfileData = async () => {
    try {
      const formData = new FormData();
      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("address", JSON.stringify(userData.address));
      formData.append("gender", userData.gender);
      formData.append("dob", userData.dob);
      image && formData.append("image", image);

      const { data } = await axios.post(
        backendUrl + "/api/user/update-profile",
        formData,
        { headers: { token } },
      );

      if (data.success) {
        toast.success(data.message);
        await loadUserProfileData();
        setIsEdit(false);
        setImage(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return userData ? (
    <div className="max-w-3xl mx-auto px-4 py-12 text-slate-800 dark:text-slate-100">
      {/* Page Title & Badge */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-medium mb-3">
          <ShieldCheck className="w-4 h-4" /> Patient Account Management
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          My Profile
        </h1>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-sm space-y-8">
        {/* Profile Header / Avatar Section */}
        <div className="flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-slate-100 dark:border-slate-800">
          <div className="relative group">
            {isEdit ? (
              <label htmlFor="image" className="cursor-pointer block relative">
                <img
                  className="w-32 h-32 rounded-2xl object-cover ring-4 ring-emerald-500/20 shadow-md opacity-90 hover:opacity-100 transition-all"
                  src={image ? URL.createObjectURL(image) : userData.image}
                  alt="Profile preview"
                />
                <div className="absolute inset-0 bg-slate-950/40 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-8 h-8 text-white" />
                </div>
                <input
                  onChange={(e) => setImage(e.target.files[0])}
                  type="file"
                  id="image"
                  hidden
                />
              </label>
            ) : (
              <img
                className="w-32 h-32 rounded-2xl object-cover ring-4 ring-slate-100 dark:ring-slate-800 shadow-md"
                src={userData.image}
                alt="Profile avatar"
              />
            )}
          </div>

          <div className="flex-1 text-center sm:text-left space-y-2">
            {isEdit ? (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Full Name
                </label>
                <input
                  className="w-full sm:max-w-sm px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xl font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  type="text"
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  value={userData.name}
                />
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {userData.name}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 flex items-center justify-center sm:justify-start gap-1.5">
                  <Mail className="w-4 h-4" /> {userData.email}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Contact Information
          </h3>

          <div className="grid sm:grid-cols-2 gap-6 bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" /> Email Address
              </p>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {userData.email}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" /> Phone Number
              </p>
              {isEdit ? (
                <input
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-emerald-500"
                  type="text"
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  value={userData.phone}
                />
              ) : (
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {userData.phone || "Not provided"}
                </p>
              )}
            </div>

            <div className="sm:col-span-2 space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> Address
              </p>
              {isEdit ? (
                <div className="space-y-2 max-w-md">
                  <input
                    className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-emerald-500"
                    type="text"
                    placeholder="Address Line 1"
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        address: {
                          ...(prev.address || {}),
                          line1: e.target.value,
                        },
                      }))
                    }
                    value={userData.address?.line1 || ""}
                  />
                  <input
                    className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-emerald-500"
                    type="text"
                    placeholder="Address Line 2"
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        address: {
                          ...(prev.address || {}),
                          line2: e.target.value,
                        },
                      }))
                    }
                    value={userData.address?.line2 || ""}
                  />
                </div>
              ) : (
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                  {userData.address?.line1 || ""}{" "}
                  {userData.address?.line2 ? <br /> : ""}{" "}
                  {userData.address?.line2 || ""}
                  {!userData.address?.line1 &&
                    !userData.address?.line2 &&
                    "Not provided"}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Basic Information Section */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Basic Information
          </h3>

          <div className="grid sm:grid-cols-2 gap-6 bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" /> Gender
              </p>
              {isEdit ? (
                <select
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-emerald-500"
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, gender: e.target.value }))
                  }
                  value={userData.gender}
                >
                  <option value="Not Selected">Not Selected</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              ) : (
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {userData.gender || "Not Selected"}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> Date of Birth
              </p>
              {isEdit ? (
                <input
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-emerald-500"
                  type="date"
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, dob: e.target.value }))
                  }
                  value={userData.dob}
                />
              ) : (
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {userData.dob || "Not provided"}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4">
          {isEdit ? (
            <button
              onClick={updateUserProfileData}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-8 py-3 rounded-2xl text-sm transition-all shadow-sm hover:shadow"
            >
              <Save className="w-4 h-4" /> Save Information
            </button>
          ) : (
            <button
              onClick={() => setIsEdit(true)}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-medium px-8 py-3 rounded-2xl text-sm transition-all shadow-sm"
            >
              <Edit3 className="w-4 h-4" /> Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  ) : null;
};

export default MyProfile;
