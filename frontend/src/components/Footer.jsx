import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import { ShieldCheck, Phone, Mail, ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 mt-24 text-slate-800 dark:text-slate-100">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-12 border-b border-slate-200 dark:border-slate-800">
          {/* Left Section (Brand Info) */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className="flex items-center gap-2.5 cursor-pointer"
              onClick={() => window.scrollTo(0, 0)}
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                MedFlow
              </span>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-lg">
              <strong className="text-slate-700 dark:text-slate-300 font-semibold">
                MedFlow – Effortless Healthcare Scheduling
              </strong>{" "}
              <br />
              Patients can instantly book appointments with trusted doctors—from
              routine check-ups to specialist care—in just a few clicks.
              Designed for modern healthcare, saving time for both patients and
              providers.
            </p>
          </div>

          {/* Middle Section (Company Links) */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Company
            </p>
            <ul className="flex flex-col gap-2.5 text-sm font-medium text-slate-600 dark:text-slate-400">
              <li>
                <Link
                  to="/"
                  onClick={() => window.scrollTo(0, 0)}
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  onClick={() => window.scrollTo(0, 0)}
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={() => window.scrollTo(0, 0)}
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="#privacy"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Right Section (Get In Touch) */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Get in Touch
            </p>
            <ul className="flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>+91-90000-90000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>customersupport@MedFlow.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© 2026 MedFlow.in — All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#terms" className="hover:underline">
              Terms of Service
            </a>
            <a href="#security" className="hover:underline">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
