import React from "react";
import { useNavigate } from "react-router-dom";

const TeamSelection = () => {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">

      <div className="w-full max-w-4xl">

        <h1 className="text-4xl font-bold text-center mb-10">
          Choose Your Workspace 
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Create Team */}
          <div className="bg-slate-800/70 backdrop-blur-xl border border-slate-700 p-8 rounded-2xl hover:scale-105 transition cursor-pointer"
               onClick={() => navigate("/dashboard")}
          >
            <h2 className="text-2xl font-semibold mb-3">
              ➕ Create New Team
            </h2>
            <p className="text-gray-400">
              Start a new workspace and invite your team members.
            </p>
          </div>

          {/* Join Team */}
          <div className="bg-slate-800/70 backdrop-blur-xl border border-slate-700 p-8 rounded-2xl hover:scale-105 transition">

            <h2 className="text-2xl font-semibold mb-3">
              🔗 Join Existing Team
            </h2>

            <input
              type="text"
              placeholder="Enter Invite Code"
              className="w-full mt-4 p-2 rounded-lg bg-slate-900 border border-slate-700 outline-none"
            />

            <button
              onClick={() => navigate("/dashboard")}
              className="mt-4 w-full bg-blue-500 py-2 rounded-lg hover:bg-blue-600"
            >
              Join Team
            </button>

          </div>

        </div>

      </div>

    </div>

  );
};

export default TeamSelection;