import React, { useContext } from "react";
import { DoctorContext } from "../context/DoctorContext";
import { AdminContext } from "../context/AdminContext";
import { useNavigate, useLocation } from "react-router-dom";
import { ShieldCheck, LogOut, ExternalLink } from "lucide-react";

const Navbar = () => {
  const { dToken, setDToken } = useContext(DoctorContext);
  const { aToken, setAToken } = useContext(AdminContext);
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    navigate("/");
    dToken && setDToken("");
    dToken && localStorage.removeItem("dToken");
    aToken && setAToken("");
    aToken && localStorage.removeItem("aToken");
  };

  const goToUserPanel = () => {
    window.open("http://localhost:5173", "_blank");
  };

  const isOnDashboard =
    location.pathname === "/admin-dashboard" ||
    location.pathname === "/doctor-dashboard";

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-10 h-20 flex items-center justify-between">
      {/* Left: Logo & Role */}
      <div className="flex items-center gap-4">
        {/* Brand Logo */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-md shadow-emerald-500/20 text-white font-bold transition-transform group-hover:scale-105">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              MedFlow
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-600">
              {aToken ? "Admin Portal" : "Doctor Portal"}
            </span>
          </div>
        </div>

        {/* User Panel Button (visible on dashboards) */}
        {isOnDashboard && (
          <button
            onClick={goToUserPanel}
            className="hidden sm:inline-flex items-center gap-1.5 ml-4 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-all"
          >
            <span>User Panel</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </button>
        )}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {isOnDashboard && (
          <button
            onClick={goToUserPanel}
            className="sm:hidden inline-flex items-center gap-1 p-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
            title="User Panel"
          >
            <ExternalLink className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={logout}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-6 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
