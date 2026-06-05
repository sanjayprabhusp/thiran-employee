import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaUserCircle, FaEnvelope, FaPhone, FaBuilding, FaUserShield, FaCalendarAlt, FaToggleOn } from 'react-icons/fa';

const Profile = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john@thiran360.ai',
    phone: user?.phone || '+1 234 567 890',
  });
  const [success, setSuccess] = useState('');

  const handleUpdate = (e) => {
    e.preventDefault();
    setSuccess('Profile updated successfully (Mock save configuration).');
    setTimeout(() => setSuccess(''), 4000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Profile</h1>
        <p className="text-xs text-gray-400 dark:text-gray-500">Configure personal fields and portal details.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Card: Summary info */}
        <div className="md:col-span-1 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center text-5xl">
            <FaUserCircle />
          </div>
          <h2 className="text-lg font-bold text-gray-800 dark:text-white mt-4">{formData.name}</h2>
          <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-3 py-1 rounded-full font-bold uppercase mt-2">
            {user?.role} Portal
          </span>
          
          <div className="w-full mt-6 space-y-4 text-left border-t border-gray-150 dark:border-gray-700 pt-4 text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center space-x-2">
              <FaBuilding className="text-gray-400 w-4" />
              <span>Department: <b>Engineering</b></span>
            </div>
            <div className="flex items-center space-x-2">
              <FaUserShield className="text-gray-400 w-4" />
              <span>Username: <b>{user?.username}</b></span>
            </div>
            <div className="flex items-center space-x-2">
              <FaCalendarAlt className="text-gray-400 w-4" />
              <span>Join Date: <b>Jan 15, 2024</b></span>
            </div>
          </div>
        </div>

        {/* Right Card: Profile edit form */}
        <div className="md:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
          <h3 className="text-base font-bold text-gray-800 dark:text-white mb-4">Edit Profile Fields</h3>
          
          {success && (
            <div className="p-4 mb-4 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-xl text-sm border border-green-200 dark:border-green-800">
              {success}
            </div>
          )}

          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="nameInput">
                Full Name
              </label>
              <input
                id="nameInput"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="emailInput">
                Email Address
              </label>
              <input
                id="emailInput"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="phoneInput">
                Phone Number
              </label>
              <input
                id="phoneInput"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              />
            </div>

            <div className="flex justify-end pt-4 border-t border-gray-150 dark:border-gray-700">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Profile;
