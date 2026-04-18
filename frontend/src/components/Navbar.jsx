import React, { useState, useEffect } from "react";
import { Menu, LogOut, User, Bell, Search, CheckCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";
import { useNavigate } from "react-router-dom";
import TasklyfeLogo from "./TasklyfeLogo";

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const navigate = useNavigate();
  const [team, setTeam] = useState(localStorage.getItem("team") || null);
  const [role, setRole] = useState(localStorage.getItem("role") || "Member");
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const storedTeam = localStorage.getItem("team");
    const storedRole = localStorage.getItem("role");
    if (storedTeam) setTeam(storedTeam);
    if (storedRole) setRole(storedRole);
  }, []);

  const handleLogout = () => {
    logout();
    localStorage.removeItem("team");
    localStorage.removeItem("role");
    navigate("/");
  };

  const handleSwitchTeam = () => {
    navigate("/team");
  };

  const getRoleBadgeColor = () => {
    return role === "Admin" ? "bg-red-500" : "bg-blue-500";
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200 shadow-sm">

      {/* LEFT */}
      <div className="flex items-center gap-4">

        {/* 🔥 HAMBURGER */}
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600 hover:text-teal-600"
        >
          <Menu size={20} />
        </button>

        <TasklyfeLogo />

        {/* Team Info Card */}
        {team && (
          <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
            <div>
              <p className="text-xs text-gray-500">Current Team</p>
              <p className="text-sm font-semibold text-gray-900">{team}</p>
            </div>
            <div className={`px-2 py-1 rounded text-xs font-bold text-white ${getRoleBadgeColor()}`}>
              {role}
            </div>
            <button
              onClick={handleSwitchTeam}
              className="text-xs text-teal-600 hover:text-teal-700 transition ml-2 border-l border-gray-300 pl-2"
            >
              Switch Team
            </button>
          </div>
        )}

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          <input
            placeholder="Search workspace..."
            className="bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent w-64"
          />
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3 relative">
        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative"
          >
            <Bell size={20} className="text-gray-600" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 shadow-xl rounded-xl z-50 overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h3 className="font-semibold text-gray-900">Notifications</h3>
                {unreadCount > 0 && (
                  <button 
                    onClick={() => {
                      markAllAsRead();
                      setShowNotifications(false);
                    }}
                    className="text-xs text-teal-600 hover:text-teal-800 font-medium"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-gray-500 text-sm">
                    No notifications yet
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div 
                      key={notif.id} 
                      onClick={() => {
                        if (!notif.read) markAsRead(notif.id);
                      }}
                      className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer flex gap-3 ${!notif.read ? 'bg-teal-50/30' : ''}`}
                    >
                      <div className="mt-1">
                        <CheckCircle size={16} className={notif.read ? 'text-gray-400' : 'text-teal-500'} />
                      </div>
                      <div>
                        <p className={`text-sm ${notif.read ? 'text-gray-600' : 'text-gray-900 font-medium'}`}>
                          {notif.message}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {new Date(notif.createdAt).toLocaleDateString()} at {new Date(notif.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Avatar */}
        {user?.profilePhoto ? (
          <img src={`http://localhost:5000${user.profilePhoto}`} alt="Avatar" className="w-10 h-10 rounded-full object-cover border-2 border-teal-500 shadow-sm cursor-pointer" onClick={() => navigate('/dashboard/profile')} />
        ) : (
          <div 
            onClick={() => navigate('/dashboard/profile')}
            className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center font-bold text-white cursor-pointer shadow-sm"
          >
            {user?.name?.charAt(0) || 'U'}
          </div>
        )}

        {/* Profile Button */}
        {user && (
          <button
            onClick={() => navigate('/dashboard/profile')}
            className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 transition border border-gray-200"
          >
            <User size={16} />
            Profile
          </button>
        )}

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600 hover:text-red-600"
        >
          <LogOut size={20} />
        </button>
      </div>

    </div>
  );
};

export default Navbar;
