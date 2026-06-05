// Employees.jsx – Updated to include employee details and bio view
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaPlus, FaEdit, FaTrash, FaSearch, FaInfoCircle } from 'react-icons/fa';
import { employeeService } from '../services/employeeService';
import DataTable from '../components/DataTable';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import ConfirmDialog from '../components/ConfirmDialog';
import Loader from '../components/Loader';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeFilters, setActiveFilters] = useState({ department: '', status: '' });
  const [deleteId, setDeleteId] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null); // for detail view
  const navigate = useNavigate();

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const data = await employeeService.getAll();
      setEmployees(data);
    } catch (err) {
      console.error('Error loading employees:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await employeeService.delete(deleteId);
      setEmployees(employees.filter(emp => emp.id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      console.error('Error deleting employee:', err);
    }
  };

  const handleFilterChange = (name, value) => {
    setActiveFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleResetFilters = () => {
    setActiveFilters({ department: '', status: '' });
    setSearch('');
  };

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase());
    const matchesDept = !activeFilters.department || emp.department === activeFilters.department;
    const matchesStatus = !activeFilters.status || emp.status === activeFilters.status;
    return matchesSearch && matchesDept && matchesStatus;
  });

  const columns = [
    {
      field: 'name',
      header: 'Name',
      sortable: true,
      render: row => (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold text-xs uppercase">
            {row.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">{row.name}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500">{row.email}</p>
          </div>
        </div>
      ),
    },
    { field: 'department', header: 'Department', sortable: true },
    {
      field: 'role',
      header: 'Role',
      sortable: true,
      render: row => (
        <span className="capitalize px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-lg">
          {row.role}
        </span>
      ),
    },
    { field: 'joiningDate', header: 'Joining Date', sortable: true },
    {
      field: 'status',
      header: 'Status',
      sortable: true,
      render: row => (
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
            row.status === 'Active'
              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
              : row.status === 'On Leave'
              ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
              : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
          }`}
        >
          {row.status}
        </span>
      ),
    },
    // New column for viewing details/bio
    {
      field: 'details',
      header: 'Details',
      render: row => (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setSelectedEmployee(row)}
          className="p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition"
          title="View Details"
        >
          <FaInfoCircle size={16} />
        </motion.button>
      ),
    },
  ];

  const filterConfigs = [
    {
      name: 'department',
      label: 'All Departments',
      options: [
        { value: 'Engineering', label: 'Engineering' },
        { value: 'HR', label: 'Human Resources' },
        { value: 'Marketing', label: 'Marketing' },
        { value: 'Design', label: 'Design' },
        { value: 'Sales', label: 'Sales' },
      ],
    },
    {
      name: 'status',
      label: 'All Statuses',
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'On Leave', label: 'On Leave' },
        { value: 'Inactive', label: 'Inactive' },
      ],
    },
  ];

  if (loading) return <Loader size="large" />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Employees</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage your workforce ({employees.length} total)
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/admin/employees/add')}
          className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl transition"
        >
          <FaPlus /> <span>Add Employee</span>
        </motion.button>
      </div>

      {/* Controls */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <SearchBar value={search} onChange={setSearch} placeholder="Search employees..." />
          <FilterBar
            filters={filterConfigs}
            activeFilters={activeFilters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={filteredEmployees}
        keyField="id"
        itemsPerPage={10}
        actions={row => (
          <div className="flex space-x-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate(`/admin/employees/edit/${row.id}`)}
              className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition"
              title="Edit"
            >
              <FaEdit size={16} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setDeleteId(row.id)}
              className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition"
              title="Delete"
            >
              <FaTrash size={16} />
            </motion.button>
          </div>
        )}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteId}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        title="Delete Employee"
        message="Are you sure you want to delete this employee? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
      />

      {/* Employee Detail Modal */}
      {selectedEmployee && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg max-w-lg w-full p-6 relative"
          >
            <button
              onClick={() => setSelectedEmployee(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              {selectedEmployee.name}
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Email:</strong> {selectedEmployee.email}</p>
            <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Phone:</strong> {selectedEmployee.phone}</p>
            <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Department:</strong> {selectedEmployee.department}</p>
            <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Role:</strong> {selectedEmployee.role}</p>
            <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Status:</strong> {selectedEmployee.status}</p>
            {selectedEmployee.bio && (
              <div className="mt-4">
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Bio</h3>
                <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line">{selectedEmployee.bio}</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Employees;
