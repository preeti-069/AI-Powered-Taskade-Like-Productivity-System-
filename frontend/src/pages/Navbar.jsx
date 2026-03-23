import React from "react";
import { Bell, Search } from "lucide-react";

const Navbar = () => {
  return (
    <div className="bg-slate-800 px-6 py-4 flex justify-between items-center border-b border-slate-700">

      {/* Search */}
      <div className="flex items-center bg-slate-700 px-3 py-2 rounded-lg w-1/3">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none ml-2 text-sm w-full"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">

        <Bell className="cursor-pointer text-gray-300 hover:text-white" />

        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
          T
        </div>

      </div>

    </div>
  );
};

export default Navbar;