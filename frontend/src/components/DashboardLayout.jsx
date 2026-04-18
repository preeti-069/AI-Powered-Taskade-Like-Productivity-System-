import { useNavigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useAuth } from "../context/AuthContext";

const DashboardLayout = () => {

  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate("/login");
        return;
      }
      const team = localStorage.getItem("team");
      if (!team) {
        navigate("/team");
      }
    }
  }, [navigate, user, loading]);

  if (loading) return (
    <div className="h-screen bg-gradient-to-br from-cyan-50 via-teal-100 to-cyan-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading your workspace...</p>
      </div>
    </div>
  );

  return (
    <div className="h-screen bg-gradient-to-br from-cyan-50 via-teal-100 to-cyan-50 text-gray-900">

      {/* Sidebar */}
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      {/* Main Section */}
      <div className="flex flex-col h-full">

        {/* Navbar */}
        <Navbar toggleSidebar={() => setSidebarOpen(true)} />

        {/* Content Area */}
        <div className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </div>

      </div>

    </div>
  );
};

export default DashboardLayout;