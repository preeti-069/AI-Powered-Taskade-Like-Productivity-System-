import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Lock, Users } from "lucide-react";
import TasklyfeLogo from "../components/TasklyfeLogo";

const CreateTeam = () => {

  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    teamName: "",
    adminId: user?.email || "",
    teamPasscode: ""
  });

  const [error, setError] = useState("");

  const generatePasscode = () => {
    const passcode = Math.random().toString(36).substring(2, 10).toUpperCase();
    setFormData({ ...formData, teamPasscode: passcode });
  };

  const handleCreate = () => {
    setError("");

    if (!formData.teamName.trim()) {
      setError("Team Name is required");
      return;
    }

    if (!formData.adminId.trim()) {
      setError("Admin ID is required");
      return;
    }

    if (!formData.teamPasscode.trim() || formData.teamPasscode.length < 4) {
      setError("Team Passcode must be at least 4 characters");
      return;
    }

    // ✅ Save team details
    localStorage.setItem("team", formData.teamName);
    localStorage.setItem("teamAdminId", formData.adminId);
    localStorage.setItem("teamPasscode", formData.teamPasscode);
    localStorage.setItem("role", "Admin");

    // ✅ Navigate to dashboard
    navigate("/dashboard");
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
            Build Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
              Team Workspace
            </span>
          </h1>

          <p className="text-xl leading-relaxed text-teal-100 mb-10">
            Create a collaborative workspace where your team can manage tasks, share ideas, and achieve goals together with ease.
          </p>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <Lock className="w-8 h-8 text-yellow-300 mb-3" />
              <h3 className="font-semibold mb-2">Secure Setup</h3>
              <p className="text-sm text-teal-100">Protected with a secure passcode</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <Users className="w-8 h-8 text-pink-300 mb-3" />
              <h3 className="font-semibold mb-2">Easy Sharing</h3>
              <p className="text-sm text-teal-100\">Share passcode with members</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex w-full lg:w-1/2 justify-center items-center p-8">

        <div className="bg-white/80 backdrop-blur-xl border border-gray-200 p-10 w-full max-w-md rounded-3xl shadow-xl">

          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-br from-teal-600 to-cyan-600 p-3 rounded-xl mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Create Workspace
            </h2>
            <p className="text-gray-600">
              Set up your team workspace in just a few steps
            </p>
          </div>

          <div className="space-y-4">

            {/* Team Name */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Team Name</label>
              <input
                value={formData.teamName}
                onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                placeholder="e.g., Marketing Team"
                className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all"
              />
            </div>

            {/* Admin ID */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Admin Email</label>
              <input
                value={formData.adminId}
                onChange={(e) => setFormData({ ...formData, adminId: e.target.value })}
                placeholder="admin@example.com"
                className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all"
              />
            </div>

            {/* Team Passcode */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Team Passcode</label>
              <div className="flex gap-2">
                <input
                  value={formData.teamPasscode}
                  onChange={(e) => setFormData({ ...formData, teamPasscode: e.target.value })}
                  placeholder="Generate or enter passcode"
                  className="flex-1 p-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all"
                />
                <button
                  onClick={generatePasscode}
                  className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:shadow-lg text-white px-4 py-3 rounded-xl font-semibold transition-all"
                >
                  Auto
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">💡 Share this with members to let them join</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            {/* Create Button */}
            <button
              onClick={handleCreate}
              className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all mt-6 transform hover:scale-[1.02]"
            >
              🚀 Create Workspace
            </button>

            {/* Footer */}
            <p className="text-center text-gray-500 text-xs mt-4">
              Need to join instead? <button onClick={() => navigate("/team")} className="text-teal-600 hover:text-teal-700 font-semibold">Go back</button>
            </p>

          </div>

        </div>

      </div>

    </div>

  );
};

export default CreateTeam;
