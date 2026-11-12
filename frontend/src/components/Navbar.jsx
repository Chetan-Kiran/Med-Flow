import React, { useContext, useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import {
  ShieldCheck,
  User,
  Calendar,
  LogOut,
  Menu,
  X,
  ChevronDown,
  ExternalLink,
} from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { token, setToken, userData } = useContext(AppContext);

  // Add subtle shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setToken(false);
    navigate("/login");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "All Doctors", path: "/doctors" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-b border-slate-200/80 dark:border-slate-800" : "bg-transparent border-b border-slate-200/60 dark:border-slate-800/60"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-md shadow-emerald-500/20 text-white font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            MedFlow
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/50 p-1.5 rounded-full border border-slate-200/60 dark:border-slate-700/60">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Admin Panel Button */}
          {location.pathname === "/" && (
            <button
              onClick={() => window.open("http://localhost:5174", "_blank")}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-all"
            >
              <span>Admin Panel</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </button>
          )}

          {token && userData ? (
            <div className="relative group">
              <div className="flex items-center gap-2 cursor-pointer p-1.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                <img
                  className="w-10 h-10 rounded-xl object-cover ring-2 ring-emerald-500/20"
                  src={userData.image || "/fallback-user.png"}
                  alt="Profile avatar"
                />
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 hidden lg:inline-block max-w-[100px] truncate">
                  {userData.name}
                </span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:rotate-180 transition-transform" />
              </div>

              {/* Dropdown Menu */}
              <div className="absolute right-0 pt-2 w-56 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-2 space-y-1">
                  <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                    <p className="text-xs font-medium text-slate-400">
                      Signed in as
                    </p>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate">
                      {userData.email}
                    </p>
                  </div>

                  <button
                    onClick={() => navigate("/my-profile")}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all"
                  >
                    <User className="w-4 h-4" /> My Profile
                  </button>

                  <button
                    onClick={() => navigate("/my-appointments")}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all"
                  >
                    <Calendar className="w-4 h-4" /> My Appointments
                  </button>

                  <div className="border-t border-slate-100 dark:border-slate-800 my-1"></div>

                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-all"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login", {state: {mode : "signup"}})}
              className="hidden md:inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-2.5 rounded-full text-xs transition-all shadow-sm hover:shadow"
            >
              Create Account
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setShowMenu(true)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 md:hidden"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm transition-opacity md:hidden ${showMenu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        >
          <div
            className={`absolute top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white dark:bg-slate-900 p-6 shadow-2xl transition-transform duration-300 flex flex-col justify-between ${showMenu ? "translate-x-0" : "translate-x-full"}`}
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                    MedFlow
                  </span>
                </div>
                <button
                  onClick={() => setShowMenu(false)}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <NavLink
                      onClick={() => setShowMenu(false)}
                      to={link.path}
                      className={({ isActive }) =>
                        `flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                          isActive
                            ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800">
              {!token && (
                <button
                  onClick={() => {
                    setShowMenu(false);
                    navigate("/login");
                  }}
                  className="w-full bg-emerald-600 text-white font-medium py-3 rounded-xl text-sm shadow-sm"
                >
                  Create Account / Login
                </button>
              )}
              <button
                onClick={() => {
                  setShowMenu(false);
                  window.open("http://localhost:5174", "_blank");
                }}
                className="w-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium py-3 rounded-xl text-sm flex items-center justify-center gap-2"
              >
                <span>Admin Panel</span>{" "}
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
