import React from "react";
import { LayoutDashboard, CheckSquare, Kanban, MessageCircle, Users } from "lucide-react";

const Sidebar = () => {
  return (
    <div className="w-64 bg-slate-800 p-5 hidden md:block">

      <h1 className="text-2xl font-bold text-blue-400 mb-10">
        TaskAI
      </h1>

      <nav className="space-y-6 text-gray-300">

        <div className="flex items-center gap-3 hover:text-white cursor-pointer">
          <LayoutDashboard size={20} /> Dashboard
        </div>

        <div className="flex items-center gap-3 hover:text-white cursor-pointer">
          <CheckSquare size={20} /> Tasks
        </div>

        <div className="flex items-center gap-3 hover:text-white cursor-pointer">
          <Kanban size={20} /> Kanban
        </div>

        <div className="flex items-center gap-3 hover:text-white cursor-pointer">
          <MessageCircle size={20} /> Chat
        </div>

        <div className="flex items-center gap-3 hover:text-white cursor-pointer">
          <Users size={20} /> Team
        </div>

      </nav>

    </div>
  );
};

export default Sidebar;