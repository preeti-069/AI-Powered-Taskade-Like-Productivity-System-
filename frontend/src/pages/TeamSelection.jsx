import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Key, Users, ChevronDown, CheckCircle } from "lucide-react";
import axios from "axios";
import TasklyfeLogo from "../components/TasklyfeLogo";

const TeamSelection = () => {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState("create");
  const [joinData, setJoinData] = useState({ passcode: "" });
  const [createData, setCreateData] = useState({ name: "", passcode: "" });
  const [joinError, setJoinError] = useState("");
  const [createError, setCreateError] = useState("");
  const [workspaces, setWorkspaces] = useState([]);
  const [expandedWorkspaceId, setExpandedWorkspaceId] = useState(null);

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const fetchWorkspaces = async () => {
    try {
      const res = await axios.get('/api/workspaces/my-workspaces');
      setWorkspaces(res.data);
    } catch (error) {
      console.error("Failed to fetch workspaces", error);
    }
  };

  const handleCreateTeam = async () => {
    setCreateError("");
    if (!createData.name.trim() || !createData.passcode.trim()) {
      setCreateError("Name and Passcode are required");
      return;
    }

    try {
      const res = await axios.post('/api/workspaces/create', createData);
      localStorage.setItem("team", res.data.name);
      localStorage.setItem("role", "Admin");
      navigate("/dashboard");
    } catch (error) {
      setCreateError(error.response?.data?.message || "Failed to create workspace");
    }
  };

  const handleJoinTeam = async () => {
    setJoinError("");
    if (!joinData.passcode.trim()) {
      setJoinError("Team Passcode is required");
      return;
    }

    try {
      const res = await axios.post('/api/workspaces/join', { passcode: joinData.passcode });
      localStorage.setItem("team", res.data.name);
      localStorage.setItem("role", "Member");
      navigate("/dashboard");
    } catch (error) {
      setJoinError(error.response?.data?.message || "Failed to join workspace");
    }
  };

  const handleEnterWorkspace = (ws) => {
    localStorage.setItem("team", ws.name);
    localStorage.setItem("role", "Member"); 
    navigate("/dashboard");
  };

  const toggleDropdown = (id) => {
    if (expandedWorkspaceId === id) setExpandedWorkspaceId(null);
    else setExpandedWorkspaceId(id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-teal-100 to-cyan-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-block mb-6">
            <TasklyfeLogo />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Workspace Hub</h1>
          <p className="text-gray-600 text-lg">Manage your teams or create a new one</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* LEFT HALF: JOINED WORKSPACES */}
          <div className="bg-white/90 backdrop-blur-xl border border-gray-200 p-8 rounded-3xl shadow-xl flex flex-col h-[600px]">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-teal-100 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Your Workspaces</h2>
              </div>
              <span className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
                {workspaces.length} Joined
              </span>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
              {workspaces.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-gray-400" />
                  </div>
                  <p>You haven't joined any workspaces yet.</p>
                </div>
              ) : (
                workspaces.map(ws => (
                  <div key={ws.id} className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition">
                    <div className="p-5 flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-lg text-gray-900">{ws.name}</h3>
                        <p className="text-sm text-gray-500">Admin: {ws.admin?.name}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleEnterWorkspace(ws)}
                          className="px-4 py-2 bg-teal-50 text-teal-700 rounded-lg hover:bg-teal-100 font-medium transition text-sm"
                        >
                          Enter
                        </button>
                        <button 
                          onClick={() => toggleDropdown(ws.id)}
                          className={`p-2 rounded-lg transition-colors ${expandedWorkspaceId === ws.id ? 'bg-teal-100 text-teal-700' : 'bg-gray-50 text-gray-400 hover:text-gray-600'}`}
                        >
                          <ChevronDown className={`w-5 h-5 transition-transform ${expandedWorkspaceId === ws.id ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                    </div>
                    
                    {/* Members Dropdown */}
                    {expandedWorkspaceId === ws.id && (
                      <div className="bg-gray-50 border-t border-gray-100 p-4">
                        <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">Members ({ws.members.length})</p>
                        <div className="space-y-2">
                          {ws.members.map(member => (
                            <div key={member._id} className="flex items-center gap-3 bg-white p-2 rounded-lg border border-gray-100">
                              {member.profilePhoto ? (
                                <img src={`http://localhost:5000${member.profilePhoto}`} alt={member.name} className="w-8 h-8 rounded-full object-cover" />
                              ) : (
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-cyan-400 flex items-center justify-center text-white text-xs font-bold">
                                  {member.name.charAt(0)}
                                </div>
                              )}
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900">{member.name}</p>
                                <p className="text-xs text-gray-500">{member.email}</p>
                              </div>
                              {ws.admin?._id === member._id && (
                                <span className="text-xs font-bold bg-red-100 text-red-700 px-2 py-1 rounded">Admin</span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* RIGHT HALF: CREATE / JOIN */}
          <div className="flex flex-col h-[600px]">
            {/* Tab Buttons */}
            <div className="flex gap-3 mb-6 bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => setSelectedTab("create")}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                  selectedTab === "create"
                    ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Plus className="w-4 h-4" />
                Create
              </button>
              <button
                onClick={() => setSelectedTab("join")}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                  selectedTab === "join"
                    ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Key className="w-4 h-4" />
                Join
              </button>
            </div>

            {/* CREATE CARD */}
            {selectedTab === "create" && (
              <div className="bg-white/90 backdrop-blur-xl border border-gray-200 p-8 rounded-3xl shadow-xl flex-1">
                <div className="mb-6">
                  <div className="inline-block bg-gradient-to-br from-teal-600 to-cyan-600 p-3 rounded-xl mb-4">
                    <Plus className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Create Workspace</h2>
                  <p className="text-gray-600 text-sm">
                    Set up your team and invite members
                  </p>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Workspace Name</label>
                    <input
                      value={createData.name}
                      onChange={(e) => setCreateData({ ...createData, name: e.target.value })}
                      placeholder="e.g. Design Team"
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Secure Passcode</label>
                    <input
                      value={createData.passcode}
                      onChange={(e) => setCreateData({ ...createData, passcode: e.target.value })}
                      placeholder="Set a secret passcode"
                      type="password"
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  {createError && (
                    <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm">{createError}</div>
                  )}
                </div>

                <button
                  onClick={handleCreateTeam}
                  className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition transform hover:-translate-y-0.5"
                >
                  Create Workspace →
                </button>
              </div>
            )}

            {/* JOIN CARD */}
            {selectedTab === "join" && (
              <div className="bg-white/90 backdrop-blur-xl border border-gray-200 p-8 rounded-3xl shadow-xl flex-1">
                <div className="mb-6">
                  <div className="inline-block bg-gradient-to-br from-teal-600 to-cyan-600 p-3 rounded-xl mb-4">
                    <Key className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Join Workspace</h2>
                  <p className="text-gray-600 text-sm">
                    Enter passcode to join an existing team
                  </p>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Team Passcode</label>
                    <input
                      value={joinData.passcode}
                      onChange={(e) => setJoinData({ ...joinData, passcode: e.target.value })}
                      placeholder="Enter the workspace passcode"
                      type="password"
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <p className="text-xs text-gray-500 mt-2">Ask your team admin for the passcode</p>
                  </div>
                  {joinError && (
                    <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm">{joinError}</div>
                  )}
                </div>

                <button
                  onClick={handleJoinTeam}
                  className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition transform hover:-translate-y-0.5"
                >
                  Join Workspace →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamSelection;
