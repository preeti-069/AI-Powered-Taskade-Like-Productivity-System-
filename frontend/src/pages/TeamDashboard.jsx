import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Users, Lock, Copy, LogOut, Settings } from "lucide-react";

const TeamDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [team, setTeam] = useState(localStorage.getItem("team") || "No Team");
  const [role, setRole] = useState(localStorage.getItem("role") || "Member");
  const [members, setMembers] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("teamMembers");
    if (stored) {
      try {
        setMembers(JSON.parse(stored));
      } catch {
        setMembers([]);
      }
    }
  }, []);

  const getMemberCount = () => members.length || 1;

  const copyPasscode = () => {
    const passcode = localStorage.getItem("teamPasscode");
    if (passcode) {
      navigator.clipboard.writeText(passcode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleLeaveTeam = () => {
    if (window.confirm("Leave this workspace? You'll need the passcode to rejoin.")) {
      localStorage.removeItem("team");
      localStorage.removeItem("role");
      localStorage.removeItem("teamPasscode");
      localStorage.removeItem("teamAdminId");
      localStorage.removeItem("joinedUserId");
      navigate("/team");
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Team Dashboard</h1>
        <p className="text-gray-400 mt-1">Manage your workspace, members, and settings</p>
      </div>

      {/* Team Overview Card */}
      <div className="bg-gradient-to-br from-teal-900 to-slate-900 border border-teal-500/40 p-8 rounded-2xl">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <p className="text-gray-400 text-sm mb-2">Workspace</p>
            <h2 className="text-2xl font-bold text-teal-300">{team}</h2>
          </div>
          <div>
            <p className="text-gray-400 text-sm mb-2">Your Role</p>
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-sm font-bold text-white ${role === "Admin" ? "bg-red-600" : "bg-blue-600"}`}>
                {role}
              </span>
            </div>
          </div>
          <div>
            <p className="text-gray-400 text-sm mb-2">Members</p>
            <h2 className="text-2xl font-bold text-emerald-300">{getMemberCount()}</h2>
          </div>
        </div>
      </div>

      {/* Passcode Sharing (Admin Only) */}
      {role === "Admin" && (
        <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
          <div className="flex items-center gap-3 mb-4">
            <Lock className="text-yellow-400" size={24} />
            <h2 className="text-xl font-semibold">Share Team Passcode</h2>
          </div>
          <p className="text-gray-400 mb-4">Give this passcode to team members so they can join your workspace</p>
          <div className="flex gap-3">
            <div className="flex-1 bg-slate-900 px-4 py-3 rounded-lg border border-slate-600">
              <code className="text-teal-300 font-mono text-lg font-bold">
                {localStorage.getItem("teamPasscode") || "N/A"}
              </code>
            </div>
            <button
              onClick={copyPasscode}
              className={`px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2 ${
                copied
                  ? "bg-green-600 text-white"
                  : "bg-teal-600 hover:bg-teal-700 text-white"
              }`}
            >
              <Copy size={18} />
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
      )}

      {/* Team Members */}
      <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
        <div className="flex items-center gap-3 mb-4">
          <Users className="text-blue-400" size={24} />
          <h2 className="text-xl font-semibold">Team Members ({members.length})</h2>
        </div>
        {members.length === 0 ? (
          <p className="text-gray-400">No members added yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 text-gray-400">Name</th>
                  <th className="text-left py-3 text-gray-400">Role</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member) => (
                  <tr key={member.id} className="border-b border-slate-700 hover:bg-slate-700/50">
                    <td className="py-3">{member.name}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs font-bold text-white ${
                        member.role === "Admin" ? "bg-red-600" : "bg-blue-600"
                      }`}>
                        {member.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4">
        {role === "Admin" && (
          <>
            <button
              onClick={() => navigate("/dashboard/invite-members")}
              className="bg-sky-600 hover:bg-sky-700 px-4 py-3 rounded-lg font-semibold transition"
            >
              + Invite Members
            </button>
            <button
              onClick={() => navigate("/dashboard/roles")}
              className="bg-emerald-600 hover:bg-emerald-700 px-4 py-3 rounded-lg font-semibold transition"
            >
              Manage Roles
            </button>
          </>
        )}
        <button
          onClick={handleLeaveTeam}
          className="bg-red-600 hover:bg-red-700 px-4 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
        >
          <LogOut size={18} />
          Leave Workspace
        </button>
      </div>
    </div>
  );
};

export default TeamDashboard;
