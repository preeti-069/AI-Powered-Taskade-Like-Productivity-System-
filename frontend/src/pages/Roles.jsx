import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import RoleGuard from "../components/RoleGuard";

const ROLES = ["Admin", "Member"];

const RolesPageContent = () => {
  const { user } = useAuth();
  const [members, setMembers] = useState([
    { id: 1, name: "Alice Johnson", role: "Admin" },
    { id: 2, name: "Ravi Kumar", role: "Member" },
    { id: 3, name: "Maria Liu", role: "Member" },
  ]);

  useEffect(() => {
    const stored = localStorage.getItem("teamMembers");
    if (stored) {
      setMembers(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("teamMembers", JSON.stringify(members));
  }, [members]);

  const updateRole = (id, role) => {
    setMembers((prev) => {
      const updated = prev.map((m) => (m.id === id ? { ...m, role } : m));
      const current = updated.find((m) => m.name === user?.name);
      if (current) {
        localStorage.setItem("role", current.role);
      }
      return updated;
    });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Team Roles</h1>

      <p className="text-gray-400 mb-4">
        Manage role assignments for your workspace. Admin users can manage tasks, members, and settings.
      </p>

      <div className="bg-slate-800 p-6 rounded-2xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="py-2">Name</th>
              <th className="py-2">Role</th>
              <th className="py-2">Change Role</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id} className="border-b border-slate-700">
                <td className="py-2">{member.name}</td>
                <td className="py-2">{member.role}</td>
                <td className="py-2">
                  <select
                    value={member.role}
                    onChange={(e) => updateRole(member.id, e.target.value)}
                    className="rounded bg-slate-700 py-1 px-2"
                  >
                    {ROLES.map((role) => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Roles = () => {
  return (
    <RoleGuard requiredRole="Admin">
      <RolesPageContent />
    </RoleGuard>
  );
};

export default Roles;

