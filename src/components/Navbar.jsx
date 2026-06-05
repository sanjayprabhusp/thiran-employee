import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import { FaBars, FaSignOutAlt, FaUser } from 'react-icons/fa';

const Navbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-150">
      <div className="flex h-16 items-center justify-between px-6">
        
        {/* Left Section: Mobile Menu Trigger & Brand Title */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition lg:hidden focus:outline-none"
            aria-label="Toggle Sidebar"
          >
            <FaBars className="w-5 h-5" />
          </button>
          
          <Link to="/dashboard" className="flex items-center space-x-2">
            <span className="font-bold text-lg bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-450">
              Thiran360 AI
            </span>
            <span className="hidden sm:inline-block h-4 w-px bg-slate-200 dark:bg-slate-800" />
            <span className="hidden sm:inline-block text-xs font-bold text-slate-500 dark:text-slate-400 tracking-wider uppercase">
              Workforce Hub
            </span>
          </Link>
        </div>

        {/* Right Section: Actions & Profile */}
        <div className="flex items-center space-x-4">
          <ThemeToggle />

          {user && (
            <div className="flex items-center space-x-3 border-l border-slate-250 dark:border-slate-800 pl-4">
              <div className="hidden md:flex flex-col text-right">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {user.name || user.username}
                </span>
                <span className="text-xs text-slate-450 dark:text-slate-500 capitalize">
                  {user.role} Portal
                </span>
              </div>

              {/* Profile Avatar (Static element) */}
              <div
                className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-50 dark:bg-slate-800 text-blue-650 dark:text-blue-400 border border-blue-100 dark:border-slate-750 transition cursor-default"
                title="Profile"
              >
                <FaUser className="w-3.5 h-3.5" />
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition focus:outline-none"
                title="Log Out"
              >
                <FaSignOutAlt className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
