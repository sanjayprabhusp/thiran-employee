import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { attendanceService } from '../services/attendanceService';
import { useAuth } from '../context/AuthContext';
import DataTable from '../components/DataTable';
import FilterBar from '../components/FilterBar';
import Loader from '../components/Loader';
import { FaClock, FaClockLine } from 'react-icons/fa';
import { ATTENDANCE_STATUS } from '../utils/constants';

/**
 * Attendance Component
 * @description Track employee attendance with clock in/out functionality
 * @returns {React.ReactElement} Attendance tracking page with time tracking
 */
const Attendance = () => {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [clockedIn, setClockedIn] = useState(false);
  const [clockingIn, setClockingIn] = useState(false);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const data = await attendanceService.getAll();
      setAttendance(data);
      // Check if user is already clocked in
      const today = new Date().toISOString().split('T')[0];
      const todayRecord = data.find(r => r.date === today && r.checkOut === '---');
      setClockedIn(!!todayRecord);
    } catch (err) {
      console.error('Error fetching attendance:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClockIn = async () => {
    setClockingIn(true);
    try {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
      const today = now.toISOString().split('T')[0];
      
      // Create or update attendance record
      const existingRecord = attendance.find(r => r.date === today);
      if (existingRecord && existingRecord.checkIn === '---') {
        await attendanceService.update(existingRecord.id, {
          ...existingRecord,
          checkIn: timeString,
          status: 'Present'
        });
      } else if (!existingRecord) {
        await attendanceService.clockIn(user.username, user.username);
      }
      
      setClockedIn(true);
      await fetchAttendance();
    } catch (err) {
      console.error('Error clocking in:', err);
    } finally {
      setClockingIn(false);
    }
  };

  const handleClockOut = async () => {
    setClockingIn(true);
    try {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
      const today = now.toISOString().split('T')[0];
      
      const todayRecord = attendance.find(r => r.date === today);
      if (todayRecord) {
        await attendanceService.update(todayRecord.id, {
          ...todayRecord,
          checkOut: timeString,
          status: 'Present'
        });
      }
      
      setClockedIn(false);
      await fetchAttendance();
    } catch (err) {
      console.error('Error clocking out:', err);
    } finally {
      setClockingIn(false);
    }
  };

  const filteredAttendance = attendance.filter(record => {
    return !statusFilter || record.status === statusFilter;
  });

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Present':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300';
      case 'Absent':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300';
      case 'Late':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300';
      case 'On Leave':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300';
      case 'Half Day':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-300';
    }
  };

  const columns = [
    { field: 'name', header: 'Employee Name', sortable: true },
    { field: 'date', header: 'Date', sortable: true },
    { field: 'checkIn', header: 'Clock In', sortable: false },
    { field: 'checkOut', header: 'Clock Out', sortable: false },
    { field: 'status', header: 'Status', sortable: true }
  ];

  const filters = [
    {
      name: 'status',
      label: 'Status',
      options: ATTENDANCE_STATUS.map(status => ({
        value: status,
        label: status
      }))
    }
  ];

  if (loading) {
    return <Loader size="large" />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Attendance</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Track employee attendance and working hours</p>
        </div>
      </div>

      {/* Clock In/Out Card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 dark:from-blue-700 dark:via-blue-800 dark:to-indigo-800 rounded-2xl shadow-lg p-8 text-white border border-blue-400 dark:border-blue-600"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">Time Tracking</h2>
            <p className="text-blue-100">
              {clockedIn ? (
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
                  You are currently clocked in
                </span>
              ) : (
                <span>Click below to clock in</span>
              )}
            </p>
          </div>
          {clockedIn ? (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleClockOut}
              disabled={clockingIn}
              className="bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white px-8 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition shadow-lg"
            >
              <FaClockLine className="w-5 h-5" />
              {clockingIn ? 'Processing...' : 'Clock Out'}
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleClockIn}
              disabled={clockingIn}
              className="bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white px-8 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition shadow-lg"
            >
              <FaClock className="w-5 h-5" />
              {clockingIn ? 'Processing...' : 'Clock In'}
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Filter */}
      <FilterBar
        filters={filters}
        activeFilters={{ status: statusFilter }}
        onFilterChange={(name, value) => setStatusFilter(value)}
        onReset={() => setStatusFilter('')}
      />

      {/* Table */}
      {filteredAttendance.length > 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-150 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-900/50">
                <tr>
                  {columns.map((col) => (
                    <th
                      key={col.field}
                      className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                    >
                      {col.header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-150 dark:divide-gray-700 bg-white dark:bg-gray-800">
                {filteredAttendance.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                      {record.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                      {record.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                      {record.checkIn}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                      {record.checkOut}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadgeClass(record.status)}`}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400">No attendance records found</p>
        </div>
      )}
    </motion.div>
  );
};

export default Attendance;
