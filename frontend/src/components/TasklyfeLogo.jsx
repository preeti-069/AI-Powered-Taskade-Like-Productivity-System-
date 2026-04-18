import React from "react";
import { Sparkles, Zap, Shield } from "lucide-react";

const TasklyfeLogo = ({ size = 32, className = "" }) => {
  const iconSize = Math.max(16, size);

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-teal-500 via-cyan-500 to-blue-500 shadow-lg flex items-center justify-center">
        <div className="absolute -top-1 -left-1 w-3 h-3 rounded-full bg-white/90 shadow-sm"></div>
        <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-white/90 shadow-sm"></div>
        <Sparkles size={iconSize * 0.5} className="text-white" />
      </div>
      <div>
        <div className="text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-slate-100">
          Tasklyfe
        </div>
        <div className="text-xs text-slate-100 tracking-widest">AI Task Management</div>
      </div>
    </div>
  );
};

export default TasklyfeLogo;
