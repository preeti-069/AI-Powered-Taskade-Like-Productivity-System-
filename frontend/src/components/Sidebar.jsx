import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  LayoutDashboard,
  CheckSquare,
  Kanban as KanbanIcon,
  MessageCircle,
  FileText,
  FolderOpen,
  BarChart3,
  Bell,
  Clock,
  Calendar,
  Users,
  Settings,
  Zap,
  Target,
  BookOpen,
  PieChart,
  TrendingUp,
  Brain,
  Star,
  Archive,
  Search,
  User
} from "lucide-react";

const Sidebar = ({ open, setOpen }) => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("dashboard");

  const menuItems = [
    {
      section: "Core Features",
      items: [
        { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
        { id: "tasks", label: "Task Management", icon: CheckSquare, path: "/dashboard/tasks" },
        { id: "kanban", label: "Kanban Board", icon: KanbanIcon, path: "/dashboard/kanban" },
        { id: "chat", label: "Team Chat", icon: MessageCircle, path: "/dashboard/chat" },
        { id: "notes", label: "Notes", icon: FileText, path: "/dashboard/notes" },
        { id: "docs", label: "Documents", icon: FolderOpen, path: "/dashboard/docs" },
        { id: "productivity", label: "Productivity", icon: BarChart3, path: "/dashboard/productivity" }
      ]
    },
    {
      section: "Smart Features",
      items: [
        { id: "notifications", label: "Notifications", icon: Bell, path: "/dashboard/notifications", badge: "3" },
        { id: "reminders", label: "Reminders", icon: Clock, path: "/dashboard/reminders" },
        { id: "calendar", label: "Calendar", icon: Calendar, path: "/dashboard/calendar" },
        { id: "analytics", label: "Analytics", icon: TrendingUp, path: "/dashboard/analytics" },
        { id: "ai-insights", label: "AI Insights", icon: Brain, path: "/dashboard/ai-insights" },
        { id: "goals", label: "Goals & OKRs", icon: Target, path: "/dashboard/goals" },
        { id: "templates", label: "Templates", icon: Star, path: "/dashboard/templates" }
      ]
    },
    {
      section: "Team & Tools",
      items: [
        { id: "team", label: "Team Members", icon: Users, path: "/dashboard/team" },
        { id: "search", label: "Search", icon: Search, path: "/dashboard/search" },
        { id: "archive", label: "Archive", icon: Archive, path: "/dashboard/archive" },
        { id: "settings", label: "Settings", icon: Settings, path: "/dashboard/settings" }
      ]
    }
  ];

  const handleNavigation = (item) => {
    setActiveSection(item.id);
    navigate(item.path);
    setOpen(false);
  };

  return (
    <>
      {/* 🔥 OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
        />
      )}

      {/* 🔥 SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 p-6 z-50 transform transition-all duration-300 shadow-2xl border-r border-slate-700
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >

        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-2 rounded-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Tasklyfe</h1>
              <p className="text-xs text-slate-400">AI-Powered Workspace</p>
            </div>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <X size={20} className="text-slate-400" />
          </button>
        </div>

        {/* MENU SECTIONS */}
        <div className="space-y-8 overflow-y-auto h-full pb-20">

          {menuItems.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              {/* Section Header */}
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">
                {section.section}
              </h3>

              {/* Menu Items */}
              <nav className="space-y-1">
                {section.items.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleNavigation(item)}
                    className={`group flex items-center gap-3 px-3 py-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-slate-700/50
                    ${activeSection === item.id
                      ? "bg-gradient-to-r from-teal-600/20 to-cyan-600/20 border-l-2 border-teal-500 text-teal-300"
                      : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <div className={`p-1.5 rounded-md transition-colors
                      ${activeSection === item.id
                        ? "bg-teal-500/20 text-teal-400"
                        : "text-slate-400 group-hover:text-slate-300"
                      }`}>
                      <item.icon size={18} />
                    </div>

                    <span className="flex-1 text-sm font-medium">{item.label}</span>

                    {/* Badge for notifications */}
                    {item.badge && (
                      <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-semibold">
                        {item.badge}
                      </span>
                    )}

                    {/* Active indicator */}
                    {activeSection === item.id && (
                      <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          ))}

        </div>

        {/* BOTTOM SECTION */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-xs font-medium text-white">AI Assistant</p>
                <p className="text-xs text-slate-400">Always ready to help</p>
              </div>
            </div>
            <button className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-xs py-2 rounded-md hover:shadow-lg transition-all">
              Ask AI
            </button>
          </div>
        </div>

      </div>
    </>
  );
};

export default Sidebar;