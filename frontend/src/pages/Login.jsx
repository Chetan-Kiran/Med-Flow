import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const Login = () => {
  const { backendUrl, token, setToken, aToken, setAToken, dToken, setDToken } =
    useContext(AppContext);
  const navigate = useNavigate();

  const [role, setRole] = useState("Admin"); // 'Admin' | 'Doctor' | 'Patient'
  const [mode, setMode] = useState("Login"); // 'Login' | 'Sign Up' (Patient only)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (role === "Admin") {
        const { data } = await axios.post(backendUrl + "/api/admin/login", {
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("aToken", data.token);
          setAToken(data.token);
          toast.success("Admin Login Successful");
          navigate("/admin-dashboard");
        } else {
          toast.error(data.message);
        }
      } else if (role === "Doctor") {
        const { data } = await axios.post(backendUrl + "/api/doctor/login", {
          email,
          password,
        });
        if (data.success) {
          localStorage.setItem("dToken", data.token);
          setDToken(data.token);
          toast.success("Doctor Login Successful");
          navigate("/doctor-dashboard");
        } else {
          toast.error(data.message);
        }
      } else {
        const endpoint =
          mode === "Sign Up" ? "/api/user/register" : "/api/user/login";
        const payload =
          mode === "Sign Up" ? { name, email, password } : { email, password };
        const { data } = await axios.post(backendUrl + endpoint, payload);
        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          toast.success(
            mode === "Sign Up" ? "Account Created" : "Login Successful",
          );
          navigate("/");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (aToken) navigate("/admin-dashboard");
    else if (dToken) navigate("/doctor-dashboard");
    else if (token && role === "Patient") navigate("/");
  }, [token, aToken, dToken]);

  return (
    <form
      onSubmit={onSubmitHandler}
      className="min-h-[80vh] flex items-center justify-center px-4"
    >
      <div className="flex flex-col gap-4 w-full max-w-md p-8 border border-slate-200 rounded-2xl bg-white text-slate-600 text-sm shadow-xl shadow-slate-100">
        <div className="flex items-center justify-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="text-xl font-extrabold text-slate-900">MedFlow</span>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
          {["Admin", "Doctor", "Patient"].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => {
                setRole(item);
                if (item !== "Patient") setMode("Login");
              }}
              className={`py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === item
                  ? "bg-white text-emerald-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {role === "Patient" && mode === "Sign Up"
              ? "Create Account"
              : `${role} Login`}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {role === "Patient"
              ? "Please sign in or create an account to book an appointment"
              : `Sign in with your ${role.toLowerCase()} credentials`}
          </p>
        </div>

        {role === "Patient" && mode === "Sign Up" && (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white outline-none focus:border-emerald-600"
              required
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white outline-none focus:border-emerald-600"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white outline-none focus:border-emerald-600"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-all cursor-pointer mt-1"
        >
          {role === "Patient" && mode === "Sign Up"
            ? "Create Account"
            : "Login"}
        </button>

        {role === "Patient" && (
          <p className="text-xs text-center">
            {mode === "Sign Up" ? (
              <>
                Already have an account?{" "}
                <span
                  onClick={() => setMode("Login")}
                  className="text-emerald-600 font-semibold underline cursor-pointer"
                >
                  Login here
                </span>
              </>
            ) : (
              <>
                Don&apos;t have an account?{" "}
                <span
                  onClick={() => setMode("Sign Up")}
                  className="text-emerald-600 font-semibold underline cursor-pointer"
                >
                  Create account
                </span>
              </>
            )}
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
