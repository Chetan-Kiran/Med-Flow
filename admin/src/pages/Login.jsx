import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { DoctorContext } from "../context/DoctorContext";
import { AdminContext } from "../context/AdminContext";
import { toast } from "react-toastify";
import { ShieldCheck } from "lucide-react";

const Login = () => {
  const [state, setState] = useState("Admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {
    setDToken,
    dToken,
    backendUrl: docBackendUrl,
  } = useContext(DoctorContext);
  const {
    setAToken,
    aToken,
    backendUrl: adminBackendUrl,
  } = useContext(AdminContext);

  const backendUrl =
    adminBackendUrl ||
    docBackendUrl ||
    import.meta.env.VITE_BACKEND_URL ||
    "http://localhost:4000";

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      const endpoint =
        state === "Admin" ? "/api/admin/login" : "/api/doctor/login";
      const { data } = await axios.post(`${backendUrl}${endpoint}`, {
        email,
        password,
      });

      if (data.success) {
        if (state === "Admin") {
          localStorage.setItem("aToken", data.token);
          setAToken(data.token);
          toast.success("Admin Login Successful!");
        } else {
          localStorage.setItem("dToken", data.token);
          setDToken(data.token);
          toast.success("Doctor Login Successful!");
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (aToken) {
      setAToken(aToken);
    }
  }, [aToken]);

  useEffect(() => {
    if (dToken) {
      setDToken(dToken);
    }
  }, [dToken]);

  return (
    <form
      onSubmit={onSubmitHandler}
      className="min-h-screen flex items-center justify-center bg-slate-50 px-4"
    >
      <div className="flex flex-col gap-4 w-full max-w-md p-8 border border-slate-200/80 rounded-2xl bg-white text-slate-600 text-sm shadow-xl shadow-slate-100">
        <div className="flex items-center justify-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="text-xl font-extrabold text-slate-900">MedFlow</span>
        </div>

        <p className="text-xl font-bold text-center text-slate-900">
          <span className="text-emerald-600">{state}</span> Login
        </p>

        <div className="w-full">
          <p className="font-semibold text-xs uppercase tracking-wider text-slate-500 mb-1">
            Email
          </p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className="border border-slate-200 bg-slate-50/50 focus:bg-white rounded-xl w-full p-2.5 outline-none focus:border-emerald-600"
            type="email"
            placeholder={state === "Admin" ? "Admin email" : "Doctor email"}
            required
          />
        </div>

        <div className="w-full">
          <p className="font-semibold text-xs uppercase tracking-wider text-slate-500 mb-1">
            Password
          </p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className="border border-slate-200 bg-slate-50/50 focus:bg-white rounded-xl w-full p-2.5 outline-none focus:border-emerald-600"
            type="password"
            placeholder="Password"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-emerald-600 hover:bg-emerald-700 text-white w-full py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer mt-1"
        >
          Login
        </button>

        {state === "Admin" ? (
          <p className="text-xs text-center">
            Doctor Login?{" "}
            <span
              onClick={() => setState("Doctor")}
              className="text-emerald-600 font-semibold underline cursor-pointer"
            >
              Click here
            </span>
          </p>
        ) : (
          <p className="text-xs text-center">
            Admin Login?{" "}
            <span
              onClick={() => setState("Admin")}
              className="text-emerald-600 font-semibold underline cursor-pointer"
            >
              Click here
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
