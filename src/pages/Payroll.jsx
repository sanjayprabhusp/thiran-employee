import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { payrollService } from '../services/payrollService';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import Loader from '../components/Loader';
import { FaMoneyBillWave, FaPlus, FaCheck, FaEye, FaDownload } from 'react-icons/fa';

const Payroll = () => {
  const { user } = useAuth();
  const [payroll, setPayroll] = useState([]);
  const [activeTab, setActiveTab] = useState('mine');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [slipModal, setSlipModal] = useState({ isOpen: false, data: null });
  const [form, setForm] = useState({ employeeId: '1', name: 'John Doe', month: 'June 2026', basicSalary: '', allowances: '', deductions: '' });
  const [error, setError] = useState('');

  const isAdmin = user?.role === 'admin';
  const empId = '1'; // Standard John Doe ID

  useEffect(() => {
    fetchPayroll();
  }, [user, activeTab]);

  const fetchPayroll = async () => {
    setLoading(true);
    try {
      if (activeTab === 'mine' || !isAdmin) {
        const data = await payrollService.getByEmployeeId(empId);
        setPayroll(data);
      } else {
        const data = await payrollService.getAll();
        setPayroll(data);
      }
    } catch (err) {
      console.error('Error fetching payroll:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGeneratePayroll = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = {
        employeeId: form.employeeId,
        name: form.name,
        month: form.month,
        basicSalary: Number(form.basicSalary),
        allowances: Number(form.allowances || 0),
        deductions: Number(form.deductions || 0)
      };
      const newPay = await payrollService.create(payload);
      setPayroll((prev) => [...prev, newPay]);
      setModalOpen(false);
      setForm({ employeeId: '1', name: 'John Doe', month: 'June 2026', basicSalary: '', allowances: '', deductions: '' });
    } catch (err) {
      setError('Failed to generate payroll slip.');
    }
  };

  const handleMarkAsPaid = async (id) => {
    try {
      await payrollService.updateStatus(id, 'Paid');
      setPayroll((prev) =>
        prev.map((slip) => (slip.id === id ? { ...slip, status: 'Paid' } : slip))
      );
    } catch (err) {
      console.error('Error marking as paid:', err);
    }
  };

  const myColumns = [
    { field: 'month', header: 'Billing Cycle', sortable: true },
    { field: 'basicSalary', header: 'Basic ($)', sortable: true },
    { field: 'netSalary', header: 'Net Total ($)', sortable: true },
    { field: 'status', header: 'Status', sortable: true, render: (row) => (
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
        row.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
      }`}>
        {row.status}
      </span>
    )},
  ];

  const globalColumns = [
    { field: 'name', header: 'Employee Name', sortable: true, render: (row) => (
      <span className="font-semibold text-gray-900 dark:text-white">{row.name}</span>
    )},
    { field: 'month', header: 'Billing Cycle', sortable: true },
    { field: 'netSalary', header: 'Net Salary ($)', sortable: true },
    { field: 'status', header: 'Status', sortable: true, render: (row) => (
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
        row.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
      }`}>
        {row.status}
      </span>
    )},
  ];

  if (loading) return <Loader size="large" />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Payroll Slips Management</h1>
          <p className="text-xs text-gray-400 dark:text-gray-500">View salary sheets, generate slips and handle accounting logs.</p>
        </div>
        {isAdmin && activeTab === 'global' && (
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition shadow-md shadow-blue-500/10 focus:outline-none"
          >
            <FaPlus />
            <span>Generate Payslip</span>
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
            My Salary Slips
          </button>
          <button
            onClick={() => setActiveTab('global')}
            className={`px-6 py-3 text-sm font-semibold border-b-2 transition ${
              activeTab === 'global'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'
            }`}
          >
            Global Payroll Registry
          </button>
        </div>
      )}

      {/* Tables & actions */}
      {activeTab === 'mine' || !isAdmin ? (
        <DataTable
          columns={myColumns}
          data={payroll}
          itemsPerPage={5}
          actions={(row) => (
            <button
              onClick={() => setSlipModal({ isOpen: true, data: row })}
              className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition"
            >
              <FaEye className="w-3 h-3" />
              <span>Details</span>
            </button>
          )}
        />
      ) : (
        <DataTable
          columns={globalColumns}
          data={payroll}
          itemsPerPage={5}
          actions={(row) => (
            <div className="flex gap-2">
              <button
                onClick={() => setSlipModal({ isOpen: true, data: row })}
                className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition"
                title="View Invoice"
              >
                <FaEye className="w-4 h-4" />
              </button>
              {row.status === 'Pending' && (
                <button
                  onClick={() => handleMarkAsPaid(row.id)}
                  className="p-1.5 text-green-600 hover:bg-green-50 dark:hover:bg-green-950/30 rounded transition"
                  title="Mark as Paid"
                >
                  <FaCheck className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        />
      )}

      {/* Generate Payslip Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Generate Payroll Slip">
        <form onSubmit={handleGeneratePayroll} className="space-y-4">
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="empId">
                Select Employee
              </label>
              <select
                id="empId"
                value={form.employeeId}
                onChange={(e) => {
                  const emp = e.target.value === '1' ? 'John Doe' : e.target.value === '3' ? 'Michael Brown' : 'Sarah Wilson';
                  setForm((prev) => ({ ...prev, employeeId: e.target.value, name: emp }));
                }}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              >
                <option value="1">John Doe (Engineering)</option>
                <option value="3">Michael Brown (Engineering)</option>
                <option value="4">Sarah Wilson (Marketing)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="month">
                Billing Cycle
              </label>
              <input
                id="month"
                type="text"
                required
                value={form.month}
                onChange={(e) => setForm((prev) => ({ ...prev, month: e.target.value }))}
                placeholder="e.g. June 2026"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="basic">
                Basic ($)
              </label>
              <input
                id="basic"
                type="number"
                required
                value={form.basicSalary}
                onChange={(e) => setForm((prev) => ({ ...prev, basicSalary: e.target.value }))}
                placeholder="4000"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="allowance">
                Allowances ($)
              </label>
              <input
                id="allowance"
                type="number"
                value={form.allowances}
                onChange={(e) => setForm((prev) => ({ ...prev, allowances: e.target.value }))}
                placeholder="200"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="deduction">
                Deductions ($)
              </label>
              <input
                id="deduction"
                type="number"
                value={form.deductions}
                onChange={(e) => setForm((prev) => ({ ...prev, deductions: e.target.value }))}
                placeholder="100"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              />
            </div>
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
              Generate
            </button>
          </div>
        </form>
      </Modal>

      {/* Slip Invoice Detail Modal */}
      <Modal isOpen={slipModal.isOpen} onClose={() => setSlipModal({ isOpen: false, data: null })} title="Payslip Invoice Slip">
        {slipModal.data && (
          <div className="space-y-6">
            <div className="flex justify-between border-b pb-4">
              <div>
                <h4 className="font-extrabold text-lg text-gray-900 dark:text-white">THIRAN360 AI</h4>
                <p className="text-xs text-gray-400">Corporate Automation HQ</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-gray-500">Payslip ID:</span>
                <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">#SLIP-{slipModal.data.id}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-400 block">Staff Name:</span>
                <span className="font-bold text-gray-800 dark:text-white">{slipModal.data.name}</span>
              </div>
              <div className="text-right">
                <span className="text-gray-400 block">Billing Month:</span>
                <span className="font-bold text-gray-800 dark:text-white">{slipModal.data.month}</span>
              </div>
            </div>
            <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden text-sm">
              <div className="grid grid-cols-2 bg-gray-50 dark:bg-gray-900/50 p-3 font-semibold border-b border-gray-150 dark:border-gray-750">
                <span>Description</span>
                <span className="text-right">Amount ($)</span>
              </div>
              <div className="p-3 space-y-2">
                <div className="flex justify-between">
                  <span>Basic Wage</span>
                  <span>{slipModal.data.basicSalary}.00</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Allowances</span>
                  <span>+{slipModal.data.allowances || 0}.00</span>
                </div>
                <div className="flex justify-between text-red-500">
                  <span>Deductions / Tax</span>
                  <span>-{slipModal.data.deductions || 0}.00</span>
                </div>
              </div>
              <div className="grid grid-cols-2 p-3 bg-blue-50 dark:bg-blue-900/20 font-bold border-t border-gray-150 dark:border-gray-750">
                <span>Net Credited salary</span>
                <span className="text-right text-blue-600 dark:text-blue-400">${slipModal.data.netSalary}.00</span>
              </div>
            </div>
            <div className="flex justify-between items-center text-xs text-gray-400">
              <span>Status: <b className="text-green-600">{slipModal.data.status}</b></span>
              <button
                onClick={() => alert('Download initiated (PDF format mockup).')}
                className="flex items-center space-x-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-650 rounded-lg text-gray-700 dark:text-gray-200 transition font-semibold"
              >
                <FaDownload className="w-3 h-3" />
                <span>Save PDF</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Payroll;
