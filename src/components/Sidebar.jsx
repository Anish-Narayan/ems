import React from "react";
import { Link, useLocation } from "react-router-dom";
// Using outline icons from Heroicons for a clean, light look
import {
  ChartPieIcon,
  UsersIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";

// Define navigation links in an array for easy management and scalability
const navigationLinks = [
  { name: "Dashboard", to: "/dashboard", icon: ChartPieIcon },
  { name: "Employees", to: "/employees", icon: UsersIcon },
  { name: "Profile", to: "/profile", icon: UserCircleIcon },
];

function Sidebar() {
  const location = useLocation();

  const baseLinkClasses =
    "flex items-center w-full px-3 py-2 text-sm font-medium transition-colors duration-150";
  const activeLinkClasses = "bg-blue-50 text-blue-600";
  const inactiveLinkClasses =
    "text-gray-600 hover:bg-gray-100 hover:text-gray-900";

  return (
    // The main container for the sidebar
    <aside className="w-64 flex-shrink-0 bg-white border-r border-gray-200">
      <div className="h-full flex flex-col">
        {/* Sidebar Header/Logo */}
        <div className="flex items-center justify-center h-16 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-2xl font-bold tracking-tight text-gray-800">
            EMS
          </h2>
        </div>

        {/* Navigation Links */}
        <nav className="flex-grow p-4 space-y-2">
          {navigationLinks.map((link) => {
            // Determine if the current link is active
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
      </div>
    </aside>
  );
}

export default Sidebar;