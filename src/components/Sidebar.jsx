// src/components/Sidebar.js

import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";

import {
  ChartPieIcon,
  UsersIcon,
  CalendarDaysIcon, // 1. Import the icon for Attendance
  UserCircleIcon,
  ArrowLeftOnRectangleIcon, // Icon for Logout
} from "@heroicons/react/24/outline";

// 2. Add the new link to the navigation array
const navigationLinks = [
  { name: "Dashboard", to: "/dashboard", icon: ChartPieIcon },
  { name: "Employees", to: "/employees", icon: UsersIcon },
  { name: "Attendance", to: "/attendance", icon: CalendarDaysIcon },
  { name: "Profile", to: "/profile", icon: UserCircleIcon },
];

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate("/login"); // Redirect to login page after sign out
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  const baseLinkClasses =
    "flex items-center w-full px-3 py-2 text-sm font-medium transition-colors duration-150 rounded-md";
  const activeLinkClasses = "bg-blue-50 text-blue-600";
  const inactiveLinkClasses =
    "text-gray-600 hover:bg-gray-100 hover:text-gray-900";

  return (
    <aside className="w-64 flex-shrink-0 bg-white border-r border-gray-200">
      <div className="h-full flex flex-col">
        {/* Sidebar Header/Logo */}
        <div className="flex items-center justify-center h-16 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-2xl font-bold tracking-tight text-gray-800">
            EMS
          </h2>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col flex-grow">
          <nav className="flex-grow p-4 space-y-2">
            {navigationLinks.map((link) => {
              const isActive = location.pathname.startsWith(link.to);
              const Icon = link.icon;
              
              return (
                <Link
                  key={link.name}
                  to={link.to}
                  className={`${baseLinkClasses} ${
                    isActive ? activeLinkClasses : inactiveLinkClasses
                  }`}
                >
                  <Icon className="h-6 w-6 mr-3" aria-hidden="true" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout Button at the bottom */}
          <div className="p-4 mt-auto">
            <button
              onClick={handleSignOut}
              className={`${baseLinkClasses} ${inactiveLinkClasses}`}
            >
              <ArrowLeftOnRectangleIcon className="h-6 w-6 mr-3" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;