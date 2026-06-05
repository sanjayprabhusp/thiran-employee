import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaTachometerAlt, FaTimes, FaQuestionCircle, FaCog } from 'react-icons/fa';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { user } = useAuth();

  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
  ];

  return (
    <>
      {/* Mobile Sidebar Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-900 text-slate-200 border-r border-slate-800 transition-all duration-300 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header/Logo */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-slate-800">
          <div className="flex flex-col">
            <span className="font-extrabold text-lg text-white tracking-wide">
              THIRAN360 AI
            </span>
            <span className="text-[10px] uppercase tracking-widest text-blue-400 font-bold -mt-1">
              Workforce Hub
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 rounded text-slate-400 hover:text-white lg:hidden focus:outline-none"
          >
            <FaTimes className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-1 px-4 py-6 overflow-y-auto">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                    : 'text-slate-400 hover:bg-slate-850 hover:text-white'
                }`
              }
            >
              <span className="text-base">{link.icon}</span>
              <span>{link.label}</span>
            </NavLink>
          ))}

          {/* Placeholders for visual reference, marked as coming soon / locked */}
          <div className="pt-4 border-t border-slate-800 space-y-1">
            <p className="px-4 text-[10px] uppercase font-bold text-slate-500 tracking-wider">Enterprise Modules</p>
            <div className="flex items-center justify-between px-4 py-2 text-xs text-slate-500 font-medium cursor-not-allowed">
              <span className="flex items-center space-x-3">
                <FaCog />
                <span>Settings</span>
              </span>
              <span className="text-[8px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-bold">Pro</span>
            </div>
            <div className="flex items-center justify-between px-4 py-2 text-xs text-slate-500 font-medium cursor-not-allowed">
              <span className="flex items-center space-x-3">
                <FaQuestionCircle />
                <span>Help & Support</span>
              </span>
              <span className="text-[8px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-bold">Pro</span>
            </div>
          </div>
        </nav>

        {/* Footer info */}
        <div className="p-4 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>© 2026 Thiran360 AI</p>
          <p className="text-[10px] text-blue-400/75 mt-0.5">We Build Digital Experiences</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
