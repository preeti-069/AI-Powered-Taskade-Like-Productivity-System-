import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User, Eye, EyeOff, Target, Brain, Users, BarChart3, Shield } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import TasklyfeLogo from "../components/TasklyfeLogo";

const Signup = () => {

  const navigate = useNavigate();
  const { signup } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!form.agree) {
      setError("You must agree to the terms");
      return;
    }

    setLoading(true);
    try {
      await signup(form.name, form.email, form.password);
      navigate("/team");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = () => {
    const pass = form.password;
    if (pass.length > 8 && /[A-Z]/.test(pass) && /\d/.test(pass)) return "Strong";
    if (pass.length > 5) return "Medium";
    return "Weak";
  };

  return (

    <div className="min-h-screen flex bg-gradient-to-br from-cyan-50 via-teal-100 to-cyan-50">

      {/* LEFT PANEL */}
      <div className="hidden lg:flex w-1/2 flex-col justify-center px-16 bg-gradient-to-br from-teal-700 via-cyan-600 to-teal-600 text-white relative overflow-hidden">

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full"></div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-8">
            <TasklyfeLogo />
          </div>

          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Join the Future of
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
              Productivity
            </span>
          </h1>

          <p className="text-xl leading-relaxed text-teal-100 mb-10">
            Experience intelligent task management with AI-powered insights,
            seamless team collaboration, and tools that adapt to your workflow.
          </p>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <Brain className="w-8 h-8 text-yellow-300 mb-3" />
              <h3 className="font-semibold mb-2">AI-Powered</h3>
              <p className="text-sm text-teal-100">Smart suggestions and automation</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <Users className="w-8 h-8 text-pink-300 mb-3" />
              <h3 className="font-semibold mb-2">Team Collaboration</h3>
              <p className="text-sm text-teal-100">Real-time collaboration tools</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <BarChart3 className="w-8 h-8 text-green-300 mb-3" />
              <h3 className="font-semibold mb-2">Analytics</h3>
              <p className="text-sm text-teal-100">Detailed productivity insights</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <Shield className="w-8 h-8 text-blue-300 mb-3" />
              <h3 className="font-semibold mb-2">Secure</h3>
              <p className="text-sm text-teal-100">Enterprise-grade security</p>
            </div>
          </div>
        </div>
      </div>


      {/* RIGHT PANEL */}
      <div className="flex w-full lg:w-1/2 justify-center items-center p-8">

        <div className="bg-white/80 backdrop-blur-xl border border-gray-200 shadow-2xl rounded-3xl p-10 w-full max-w-md">

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Create Your Account
            </h2>
            <p className="text-gray-600">
              Start your productivity journey today
            </p>
          </div>

          {/* Google Signup */}
          <button className="w-full border border-gray-300 py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors mb-6">
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-5"
            />
            <span className="text-gray-700 font-medium">Continue with Google</span>
          </button>

          <div className="text-center text-gray-500 mb-6 flex items-center">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="px-4 text-sm">OR</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <div className="relative">
              <User className="absolute left-4 top-4 text-gray-400" size={20} />
              <input
                name="name"
                onChange={handleChange}
                type="text"
                placeholder="Full Name"
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                required
              />
            </div>

            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-4 top-4 text-gray-400" size={20} />
              <input
                name="email"
                onChange={handleChange}
                type="email"
                placeholder="Email Address"
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-4 top-4 text-gray-400" size={20} />
              <input
                name="password"
                onChange={handleChange}
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl py-4 pl-12 pr-12 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Password Strength */}
            {form.password && (
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      getPasswordStrength() === "Strong" ? "bg-green-500 w-full" :
                      getPasswordStrength() === "Medium" ? "bg-yellow-500 w-2/3" :
                      "bg-red-500 w-1/3"
                    }`}
                  ></div>
                </div>
                <span className={`text-sm font-medium ${
                  getPasswordStrength() === "Strong" ? "text-green-600" :
                  getPasswordStrength() === "Medium" ? "text-yellow-600" :
                  "text-red-600"
                }`}>
                  {getPasswordStrength()}
                </span>
              </div>
            )}

            {/* Confirm Password */}
            <div className="relative">
              <Lock className="absolute left-4 top-4 text-gray-400" size={20} />
              <input
                name="confirmPassword"
                onChange={handleChange}
                type="password"
                placeholder="Confirm Password"
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                required
              />
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                name="agree"
                onChange={handleChange}
                className="mt-1 w-4 h-4 text-teal-600 bg-gray-100 border-gray-300 rounded focus:ring-teal-500"
              />
              <label className="text-sm text-gray-600">
                I agree to the <a href="#" className="text-teal-600 hover:underline">Terms of Service</a> and <a href="#" className="text-teal-600 hover:underline">Privacy Policy</a>
              </label>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Creating Account...
                </div>
              ) : (
                "Create Account"
              )}
            </button>

          </form>

          {/* Login Link */}
          <p className="text-center text-gray-600 mt-8">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-teal-600 hover:text-teal-700 font-medium hover:underline"
            >
              Login
            </button>
          </p>

        </div>

      </div>

    </div>

  );
};

export default Signup;