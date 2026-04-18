import React from "react";
import { useNavigate } from "react-router-dom";

const RoleGuard = ({ children, requiredRole = "Admin" }) => {
  const role = localStorage.getItem("role") || "Member";
  const navigate = useNavigate();

  if (role !== requiredRole) {
    return (
      <div className="h-full flex items-center justify-center bg-slate-900 text-white">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-400 mb-4">Access Denied</h1>
          <p className="text-gray-400 mb-6">
            This page is only accessible to {requiredRole} users. Your current role is: <span className="text-teal-300">{role}</span>
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return children;
};

export default RoleGuard;
