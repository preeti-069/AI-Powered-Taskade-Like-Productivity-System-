import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

const Login = () => {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  
  const handleLogin = () => {
    
    if (!form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    // future me yahan API call aayega
    navigate("/team");
  };

  return (

    <div className="min-h-screen flex bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">

      {/* LEFT PANEL */}
      <div className="hidden md:flex w-1/2 flex-col justify-center px-16">

        <h1 className="text-5xl font-bold mb-6 leading-tight">
          Welcome Back 👋
        </h1>

        <p className="text-gray-400 text-lg leading-relaxed">
          Log in to continue managing your tasks, collaborating with your team,
          and boosting productivity with AI-powered workflows.
        </p>

        <div className="mt-10 space-y-4 text-gray-400">
          <p>✔ AI Task Management</p>
          <p>✔ Real-time Collaboration</p>
          <p>✔ Smart Productivity Insights</p>
          <p>✔ Secure Workspace</p>
        </div>

      </div>


      {/* RIGHT PANEL */}
      <div className="flex w-full md:w-1/2 justify-center items-center">

        <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700 shadow-2xl rounded-2xl p-10 w-full max-w-md">

          <h2 className="text-3xl font-bold text-center mb-6">
            Login to Account
          </h2>

          {/* Google Login */}
          <button className="w-full border border-slate-600 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-slate-700 transition">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-5"
            />
            Continue with Google
          </button>

          <div className="text-center text-gray-400 my-4">OR</div>

          {/* Email */}
          <div className="relative mb-4">
            <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              name="email"
              onChange={handleChange}
              type="email"
              placeholder="Email Address"
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg py-2 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div className="relative mb-2">
            <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              name="password"
              onChange={handleChange}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 cursor-pointer text-gray-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          </div>

          {/* Remember + Forgot */}
          <div className="flex justify-between items-center text-sm text-gray-400 mb-4">

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="remember"
                onChange={handleChange}
              />
              Remember me
            </label>

            <span className="cursor-pointer hover:underline text-blue-400">
              Forgot password?
            </span>

          </div>

          {/* ✅ UPDATED BUTTON */}
          <button
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 py-2 rounded-lg font-semibold hover:scale-105 transition"
          >
            Login
          </button>

          {/* Signup */}
          <p className="text-center text-gray-400 mt-6">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-blue-400 cursor-pointer hover:underline"
            >
              Sign up
            </span>
          </p>

        </div>

      </div>

    </div>

  );
};

export default Login;