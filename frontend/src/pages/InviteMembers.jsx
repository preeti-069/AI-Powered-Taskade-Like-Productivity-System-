import React, { useState } from "react";
import RoleGuard from "../components/RoleGuard";

const InviteMembersContent = () => {
  const [email, setEmail] = useState("");
  const [invitations, setInvitations] = useState([]);

  const sendInvite = () => {
    if (!email.trim()) return;
    setInvitations([...invitations, { email, status: "Pending", sentAt: new Date().toLocaleString() }]);
    setEmail("");
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Invite Team Members</h1>

      <div className="bg-slate-800 p-6 rounded-2xl mb-6">
        <p className="text-gray-400 mb-4">
          Use this form to invite members to your workspace. Assigned role defaults to Member.
        </p>
        <div className="flex gap-2">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="user@example.com"
            className="flex-1 px-4 py-2 rounded bg-slate-700 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <button
            onClick={sendInvite}
            className="bg-emerald-600 hover:bg-emerald-700 px-6 py-2 rounded font-semibold transition"
          >
            Send Invite
          </button>
        </div>
      </div>

      <div className="bg-slate-800 p-6 rounded-2xl"> 
        <h2 className="text-xl font-semibold mb-3">Pending Invitations ({invitations.length})</h2>
        {invitations.length === 0 ? (
          <p className="text-gray-400">No invitations yet. Send one to get started.</p>
        ) : (
          <ul className="space-y-2">
            {invitations.map((invite, idx) => (
              <li key={idx} className="bg-slate-900 p-3 rounded flex justify-between items-center border border-slate-700">
                <div>
                  <span className="font-medium">{invite.email}</span>
                  <p className="text-xs text-gray-500 mt-1">{invite.sentAt}</p>
                </div>
                <span className="text-sm text-yellow-300 font-semibold">{invite.status}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

const InviteMembers = () => {
  return (
    <RoleGuard requiredRole="Admin">
      <InviteMembersContent />
    </RoleGuard>
  );
};

export default InviteMembers;
