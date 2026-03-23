import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";

const Signup = () => {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const getPasswordStrength = () => {
    const pass = form.password;
    if (pass.length > 8 && /[A-Z]/.test(pass) && /\d/.test(pass)) return "Strong";
    if (pass.length > 5) return "Medium";
    return "Weak";
  };

  return (

    <div className="min-h-screen flex bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">

      {/* LEFT PANEL */}
      <div className="hidden md:flex w-1/2 flex-col justify-center px-16">

        <h1 className="text-5xl font-bold mb-6 leading-tight">
          Build Your <span className="text-blue-400">Productivity Hub</span>
        </h1>

        <p className="text-gray-400 text-lg leading-relaxed">
          Join TaskAI and experience intelligent task management,
          AI-powered workflows, and seamless team collaboration.
        </p>

        <div className="mt-10 space-y-4 text-gray-400">
          <p>✔ AI Task Automation</p>
          <p>✔ Real-time Team Collaboration</p>
          <p>✔ Smart Productivity Insights</p>
          <p>✔ Secure Cloud Workspace</p>
        </div>

      </div>


      {/* RIGHT PANEL */}
      <div className="flex w-full md:w-1/2 justify-center items-center">

        <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700 shadow-2xl rounded-2xl p-10 w-full max-w-md">

          <h2 className="text-3xl font-bold text-center mb-6">
            Create Account
          </h2>

          {/* Google Signup */}
          <button className="w-full border border-slate-600 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-slate-700 transition">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-5"
            />
            Continue with Google
          </button>

          <div className="text-center text-gray-400 my-4">OR</div>

          {/* Name */}
          <div className="relative mb-4">
            <User className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              name="name"
              onChange={handleChange}
              type="text"
              placeholder="Full Name"
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg py-2 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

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

          {/* Password Strength */}
          <p className={`text-sm mb-3 ${
            getPasswordStrength() === "Strong"
              ? "text-green-400"
              : getPasswordStrength() === "Medium"
              ? "text-yellow-400"
              : "text-red-400"
          }`}>
            Strength: {getPasswordStrength()}
          </p>

          {/* Confirm Password */}
          <div className="relative mb-4">
            <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              name="confirmPassword"
              onChange={handleChange}
              type="password"
              placeholder="Confirm Password"
              className="w-full bg-slate-900 border border-slate-700 text-white rounded-lg py-2 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Terms */}
          <div className="flex items-center mb-4 text-sm text-gray-400">
            <input
              type="checkbox"
              name="agree"
              onChange={handleChange}
              className="mr-2"
            />
            I agree to the Terms & Conditions
          </div>

          {/* Button */}
          <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 py-2 rounded-lg font-semibold hover:scale-105 transition">
            Create Account
          </button>

          {/* Login */}
          <p className="text-center text-gray-400 mt-6">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-blue-400 cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>

        </div>

      </div>

    </div>

  );
};

export default Signup;