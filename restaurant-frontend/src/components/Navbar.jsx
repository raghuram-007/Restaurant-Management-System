import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="p-4 bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-amber-500 rounded-full shadow-md">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
  </svg>
          </div>
          <span className="text-xl font-bold text-white"> Restaurant Management System </span>
        </div>

        {/* Navigation Links */}
        <div className="flex gap-8">
          <Link 
            to="/menu" 
            className="relative px-3 py-2 font-medium transition-all duration-300 ease-in-out hover:text-amber-300 group"
          >
            Menu
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          
          <Link 
            to="/tables" 
            className="relative px-3 py-2 font-medium transition-all duration-300 ease-in-out hover:text-amber-300 group"
          >
            Tables
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          
          <Link 
            to="/reservations" 
            className="relative px-3 py-2 font-medium transition-all duration-300 ease-in-out hover:text-amber-300 group"
          >
            Reservations
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          
          <Link 
            to="/inventory" 
            className="relative px-3 py-2 font-medium transition-all duration-300 ease-in-out hover:text-amber-300 group"
          >
            Inventory
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          
          <Link 
            to="/orders" 
            className="relative px-3 py-2 font-medium transition-all duration-300 ease-in-out hover:text-amber-300 group"
          >
            Orders
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          
          <Link 
            to="/reports" 
            className="relative px-3 py-2 font-medium transition-all duration-300 ease-in-out hover:text-amber-300 group"
          >
            Reports
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </div>

        {/* User Profile/Status (Optional) */}
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-300">Online</span>
        </div>
      </div>
    </nav>
  );
}