import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Landing from "./pages/Landing";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import CreateTeam from "./pages/CreateTeam";
import InviteMembers from "./pages/InviteMembers";
import Roles from "./pages/Roles";
import Kanban from "./pages/Kanban";
import Notes from "./pages/Notes";
import Profile from "./pages/Profile";

// Layout + Pages
import TeamSelection from "./pages/TeamSelection";
import DashboardLayout from "./components/DashboardLayout";
import DashboardHome from "./pages/DashboardHome";
import TeamChat from "./pages/TeamChat";
import TeamDocuments from "./pages/TeamDocuments";
import CalendarView from "./pages/CalendarView";

import { AuthProvider } from "./context/AuthContext";
import { TaskProvider } from "./context/TaskContext";
import { NotificationProvider } from "./context/NotificationContext";

function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <NotificationProvider>
          <Toaster position="top-right" />
      <Routes>

        {/* 🌐 PUBLIC ROUTES */}
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* 👥 TEAM FLOW */}
        <Route path="/team" element={<TeamSelection />} />
        <Route path="/create-team" element={<CreateTeam />} />
        <Route path="/invite-members" element={<InviteMembers />} />
        <Route path="/roles" element={<Roles />} />

        {/* 📊 DASHBOARD */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route path="create-team" element={<CreateTeam />} />
          <Route path="invite-members" element={<InviteMembers />} />
          <Route path="roles" element={<Roles />} />

          {/* Default Page */}
          <Route index element={<DashboardHome />} />

          {/* Kanban */}
          <Route path="kanban" element={<Kanban />} />

          {/* Notes */}
          <Route path="notes" element={<Notes />} />

          {/* Team Chat */}
          <Route path="chat" element={<TeamChat />} />

          {/* Team Documents */}
          <Route path="docs" element={<TeamDocuments />} />

          {/* Profile */}
          <Route path="profile" element={<Profile />} />

          {/* Calendar */}
          <Route path="calendar" element={<CalendarView />} />

        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
        </NotificationProvider>
    </TaskProvider>
    </AuthProvider>
  );
}

export default App;