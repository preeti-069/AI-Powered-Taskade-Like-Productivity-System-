import React, { useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Camera, Save, LogOut } from "lucide-react";

const Profile = () => {
  const { user, logout, updateProfile, uploadProfilePhoto } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    phone: user?.phone || "",
    dateOfBirth: user?.dateOfBirth || ""
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState("");

  if (!user) {
    return (
      <div className="text-center p-10 text-white">
        <p>Please log in to view your profile.</p>
      </div>
    );
  }

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setMessage("");
    try {
      await uploadProfilePhoto(file);
      setMessage("Profile photo updated successfully!");
    } catch (error) {
      setMessage("Failed to upload photo. " + (error.response?.data?.message || ""));
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    setMessage("");
    try {
      await updateProfile(formData);
      setMessage("Profile saved successfully!");
    } catch (error) {
      setMessage("Failed to save profile. " + (error.response?.data?.message || ""));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto my-10 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200">
      <div className="bg-gradient-to-r from-teal-500 to-cyan-500 h-32 relative"></div>
      
      <div className="px-8 pb-8">
        <div className="relative flex justify-between items-end -mt-16 mb-8">
          <div className="relative group">
            {user.profilePhoto ? (
              <img 
                src={`http://localhost:5000${user.profilePhoto}`} 
                alt="Profile" 
                className="w-32 h-32 rounded-full border-4 border-white bg-white object-cover shadow-md"
              />
            ) : (
              <div className="w-32 h-32 rounded-full border-4 border-white bg-gradient-to-br from-teal-100 to-cyan-100 flex items-center justify-center text-4xl font-bold text-teal-600 shadow-md">
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}
            
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 p-3 bg-white text-gray-700 rounded-full shadow-lg border border-gray-100 hover:bg-gray-50 transition-colors"
              disabled={isUploading}
            >
              <Camera className="w-5 h-5" />
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handlePhotoUpload} 
              className="hidden" 
              accept="image/*"
            />
          </div>
          
          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="flex items-center gap-2 px-4 py-2 text-red-600 font-medium hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        {message && (
          <div className={`p-4 rounded-xl mb-6 ${message.includes("Failed") ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"}`}>
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Full Name</label>
            <input 
              value={user.name} 
              disabled 
              className="w-full bg-gray-50 border border-gray-200 text-gray-600 px-4 py-3 rounded-xl cursor-not-allowed"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Email Address</label>
            <input 
              value={user.email} 
              disabled 
              className="w-full bg-gray-50 border border-gray-200 text-gray-600 px-4 py-3 rounded-xl cursor-not-allowed"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Phone Number</label>
            <input 
              value={formData.phone} 
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="+1 (555) 000-0000"
              className="w-full bg-white border border-gray-300 text-gray-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Date of Birth</label>
            <input 
              type="date"
              value={formData.dateOfBirth} 
              onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
              className="w-full bg-white border border-gray-300 text-gray-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleSaveProfile}
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-bold rounded-xl hover:shadow-lg transition-all"
          >
            <Save className="w-5 h-5" />
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
