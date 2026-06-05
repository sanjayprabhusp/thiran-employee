import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { attendanceService } from '../services/attendanceService';
import { taskService } from '../services/taskService';
import { leaveService } from '../services/leaveService';
import { FaClock, FaCheckCircle, FaCalendarMinus, FaTasks, FaHistory } from 'react-icons/fa';
import Loader from '../components/Loader';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [clockStatus, setClockStatus] = useState({ clockedIn: false, clockedOut: false, record: null });
  const [tasks, setTasks] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Mock employee ID maps to "1" for demo accounts, otherwise uses user.username
      const empId = user?.role === 'admin' ? '1' : '1'; 
      const [status, allTasks, allLeaves] = await Promise.all([
        attendanceService.getStatus(empId),
        taskService.getAll(),
        leaveService.getByEmployeeId(empId)
      ]);
      setClockStatus(status);
      // Filter tasks assigned to current employee Name or "John Doe" (mock id 1)
      const personalTasks = allTasks.filter(t => t.assignedTo === 'John Doe' || t.assignedTo === user.username);
      setTasks(personalTasks);
      setLeaves(allLeaves);
    } catch (error) {
      console.error('Error fetching dashboard details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClockAction = async () => {
    if (!user) return;
    setActionLoading(true);
    const empId = '1'; // Defaulting to John Doe
    try {
      if (!clockStatus.clockedIn) {
        await attendanceService.clockIn(empId, user.name || user.username);
      } else {
        await attendanceService.clockOut(empId);
      }
      // Re-fetch status
      const updatedStatus = await attendanceService.getStatus(empId);
      setClockStatus(updatedStatus);
    } catch (error) {
      console.error('Error ticking clock status:', error);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <Loader size="large" />;

  const pendingTasks = tasks.filter(t => t.status !== 'Completed');
  const completedTasks = tasks.filter(t => t.status === 'Completed');

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Employee Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Welcome back, {user?.name || user?.username}. Manage your tasks, logs and requests here.
        </p>
      </div>

      {/* Clock Action Card & Performance stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Clock Card */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2 flex items-center">
              <FaClock className="text-blue-500 mr-2" /> Attendance Logging
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Clock in and clock out to record your working hours.
            </p>
            
            {/* Quick Status details */}
            <div className="my-6 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-450 dark:text-gray-500">Status:</span>
                <span className={`font-semibold ${clockStatus.clockedIn ? 'text-green-600' : 'text-gray-550'}`}>
                  {clockStatus.clockedIn ? (clockStatus.clockedOut ? 'Clocked Out' : 'Active Duty') : 'Not Working'}
                </span>
              </div>
              {clockStatus.record && (
                <>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-450 dark:text-gray-500">Clock-in Time:</span>
                    <span className="text-gray-800 dark:text-gray-250 font-medium">{clockStatus.record.checkIn}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-450 dark:text-gray-500">Clock-out Time:</span>
                    <span className="text-gray-800 dark:text-gray-250 font-medium">{clockStatus.record.checkOut}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          <button
            onClick={handleClockAction}
            disabled={clockStatus.clockedOut || actionLoading}
            className={`w-full py-3 px-4 rounded-xl text-white font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              clockStatus.clockedOut
                ? 'bg-gray-400 dark:bg-gray-700 cursor-not-allowed'
                : clockStatus.clockedIn
                ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500'
                : 'bg-green-600 hover:bg-green-700 focus:ring-green-500'
            }`}
          >
            {actionLoading ? 'Saving...' : clockStatus.clockedOut ? 'Finished Today' : clockStatus.clockedIn ? 'Clock Out' : 'Clock In'}
          </button>
        </div>

        {/* Task Performance summary */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center">
              <FaCheckCircle className="text-green-500 mr-2" /> Task Overview
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-center">
                <span className="text-2xl font-bold text-blue-650 dark:text-blue-400">{pendingTasks.length}</span>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Pending Tasks</p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl text-center">
                <span className="text-2xl font-bold text-green-650 dark:text-green-400">{completedTasks.length}</span>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Completed Tasks</p>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center text-xs text-gray-450 dark:text-gray-500">
            <span>Overall completion rate:</span>
            <span className="font-semibold text-gray-850 dark:text-gray-250">
              {tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0}%
            </span>
          </div>
        </div>

        {/* Leave balance Overview */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center">
              <FaCalendarMinus className="text-purple-500 mr-2" /> Leave Requests
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Total Approved leaves (2026):</span>
                <span className="font-semibold text-gray-800 dark:text-white">
                  {leaves.filter(l => l.status === 'Approved').reduce((acc, curr) => acc + curr.days, 0)} days
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">Pending Requests:</span>
                <span className="font-semibold text-orange-500">
                  {leaves.filter(l => l.status === 'Pending').length} requests
                </span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-450 dark:text-gray-500">
            Current Leave Year: Jan 1 - Dec 31
          </div>
        </div>

      </div>

      {/* Main Bottom Section: Tasks & Logging History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Pending Tasks Panel */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center">
            <FaTasks className="text-blue-500 mr-2" /> My Assigned Tasks
          </h3>
          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
            {pendingTasks.length > 0 ? (
              pendingTasks.map((t) => (
                <div key={t.id} className="p-4 bg-gray-50 dark:bg-gray-900/50 border border-gray-150 dark:border-gray-800 rounded-xl hover:shadow-md transition">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-sm text-gray-850 dark:text-gray-200">{t.title}</h4>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                      t.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {t.priority}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-450 mt-1 line-clamp-2">{t.description}</p>
                  <div className="flex justify-between items-center text-[11px] text-gray-400 mt-3">
                    <span>Deadline: {t.deadline}</span>
                    <span className="capitalize px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-semibold">{t.status}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-8">No active tasks assigned to you.</p>
            )}
          </div>
        </div>

        {/* Leave Requests Log */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center">
            <FaHistory className="text-purple-500 mr-2" /> Recent Leave History
          </h3>
          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
            {leaves.length > 0 ? (
              leaves.map((l) => (
                <div key={l.id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-150 dark:border-gray-800">
                  <div className="space-y-1">
                    <span className="text-sm font-semibold text-gray-805 dark:text-gray-200">{l.type}</span>
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                      {l.startDate} to {l.endDate} ({l.days} {l.days === 1 ? 'day' : 'days'})
                    </p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                    l.status === 'Approved' ? 'bg-green-100 text-green-700' :
                    l.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {l.status}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-8">No leave history records found.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default EmployeeDashboard;
