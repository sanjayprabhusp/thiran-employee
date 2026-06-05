import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { leaveService } from '../services/leaveService';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import Loader from '../components/Loader';
import { FaCalendarPlus, FaCheck, FaTimes, FaInbox } from 'react-icons/fa';

const Leaves = () => {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [activeTab, setActiveTab] = useState('mine'); // 'mine' or 'global'
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ type: 'Sick Leave', startDate: '', endDate: '', reason: '' });
  const [error, setError] = useState('');

  const isAdmin = user?.role === 'admin';
  const empId = '1'; // Standard John Doe ID

  useEffect(() => {
    fetchLeaves();
  }, [user, activeTab]);

  const fetchLeaves = async () => {
    setLoading(true);
    try {
      if (activeTab === 'mine' || !isAdmin) {
        const data = await leaveService.getByEmployeeId(empId);
        setLeaves(data);
      } else {
        const data = await leaveService.getAll();
        setLeaves(data);
      }
    } catch (err) {
      console.error('Error fetching leaves:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyLeave = async (e) => {
    e.preventDefault();
    setError('');
    const start = new Date(form.startDate);
    const end = new Date(form.endDate);
    
    if (end < start) {
      setError('End date cannot be before start date.');
      return;
    }

    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    try {
      const payload = {
        employeeId: empId,
        name: user.name || user.username,
        type: form.type,
        startDate: form.startDate,
        endDate: form.endDate,
        days: diffDays,
        reason: form.reason
      };
      const newLeave = await leaveService.create(payload);
      setLeaves((prev) => [...prev, newLeave]);
      setModalOpen(false);
      setForm({ type: 'Sick Leave', startDate: '', endDate: '', reason: '' });
    } catch (err) {
      setError('Failed to submit leave request.');
    }
  };

  const handleApproveReject = async (id, status) => {
    try {
      await leaveService.updateStatus(id, status);
      setLeaves((prev) =>
        prev.map((leave) => (leave.id === id ? { ...leave, status } : leave))
      );
    } catch (err) {
      console.error('Error updating leave status:', err);
    }
  };

  const myColumns = [
    { field: 'type', header: 'Leave Type', sortable: true },
    { field: 'startDate', header: 'Start Date', sortable: true },
    { field: 'endDate', header: 'End Date', sortable: true },
    { field: 'days', header: 'Duration', sortable: true, render: (row) => `${row.days} ${row.days === 1 ? 'day' : 'days'}` },
    { field: 'reason', header: 'Reason', sortable: false },
    { field: 'status', header: 'Status', sortable: true, render: (row) => (
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
        row.status === 'Approved' ? 'bg-green-100 text-green-700' :
        row.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
      }`}>
        {row.status}
      </span>
    )},
  ];

  const globalColumns = [
    { field: 'name', header: 'Applicant', sortable: true, render: (row) => (
      <span className="font-semibold text-gray-900 dark:text-white">{row.name}</span>
    )},
    { field: 'type', header: 'Leave Type', sortable: true },
    { field: 'days', header: 'Days', sortable: true },
    { field: 'reason', header: 'Reason', sortable: false, render: (row) => (
      <p className="max-w-[200px] truncate text-gray-500 dark:text-gray-400" title={row.reason}>{row.reason}</p>
    )},
    { field: 'status', header: 'Status', sortable: true, render: (row) => (
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
        row.status === 'Approved' ? 'bg-green-100 text-green-700' :
        row.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
      }`}>
        {row.status}
      </span>
    )},
  ];

  if (loading) return <Loader size="large" />;

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Leave Management</h1>
          <p className="text-xs text-gray-400 dark:text-gray-500">Submit, review, and configure work leaves and vacations.</p>
        </div>
        {(activeTab === 'mine' || !isAdmin) && (
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition shadow-md shadow-blue-500/10 focus:outline-none"
          >
            <FaCalendarPlus />
            <span>Apply for Leave</span>
          </button>
        )}
      </div>

      {/* Tabs */}
      {isAdmin && (
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setActiveTab('mine')}
            className={`px-6 py-3 text-sm font-semibold border-b-2 transition ${
              activeTab === 'mine'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'
            }`}
          >
            My Leaves
          </button>
          <button
            onClick={() => setActiveTab('global')}
            className={`px-6 py-3 text-sm font-semibold border-b-2 transition ${
              activeTab === 'global'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'
            }`}
          >
            Leave Approvals Inbox
          </button>
        </div>
      )}

      {/* Table grid */}
      {activeTab === 'mine' || !isAdmin ? (
        <DataTable columns={myColumns} data={leaves} itemsPerPage={5} />
      ) : (
        <DataTable
          columns={globalColumns}
          data={leaves}
          itemsPerPage={5}
          actions={(row) =>
            row.status === 'Pending' && (
              <div className="flex gap-2">
                <button
                  onClick={() => handleApproveReject(row.id, 'Approved')}
                  className="p-1 text-white bg-green-600 hover:bg-green-700 rounded transition"
                  title="Approve"
                >
                  <FaCheck className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleApproveReject(row.id, 'Rejected')}
                  className="p-1 text-white bg-red-600 hover:bg-red-700 rounded transition"
                  title="Reject"
                >
                  <FaTimes className="w-3.5 h-3.5" />
                </button>
              </div>
            )
          }
        />
      )}

      {/* Apply Leave Modal Form */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Apply for Leave">
        <form onSubmit={handleApplyLeave} className="space-y-4">
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="leaveType">
              Leave Category
            </label>
            <select
              id="leaveType"
              value={form.type}
              onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value }))}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
            >
              <option value="Sick Leave">Sick Leave</option>
              <option value="Annual Leave">Annual Leave</option>
              <option value="Casual Leave">Casual Leave</option>
              <option value="Maternity/Paternity Leave">Maternity/Paternity Leave</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="start">
                Start Date
              </label>
              <input
                id="start"
                type="date"
                required
                value={form.startDate}
                onChange={(e) => setForm((prev) => ({ ...prev, startDate: e.target.value }))}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="end">
                End Date
              </label>
              <input
                id="end"
                type="date"
                required
                value={form.endDate}
                onChange={(e) => setForm((prev) => ({ ...prev, endDate: e.target.value }))}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="reason">
              Reason / Explanation
            </label>
            <textarea
              id="reason"
              required
              rows={3}
              value={form.reason}
              onChange={(e) => setForm((prev) => ({ ...prev, reason: e.target.value }))}
              placeholder="Provide context for application approval..."
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
            />
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-150 dark:border-gray-700">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Submit Request
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Leaves;
