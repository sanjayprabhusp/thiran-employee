import React, { useState, useEffect } from 'react';
import { departmentService } from '../services/departmentService';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import Loader from '../components/Loader';
import { FaBuilding, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ isOpen: false, type: 'add', department: null });
  const [confirmDelete, setConfirmDelete] = useState({ isOpen: false, departmentId: null });
  const [form, setForm] = useState({ name: '', code: '', head: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    setLoading(true);
    try {
      const data = await departmentService.getAll();
      setDepartments(data);
    } catch (err) {
      console.error('Error loading departments:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setForm({ name: '', code: '', head: '' });
    setError('');
    setModal({ isOpen: true, type: 'add', department: null });
  };

  const handleOpenEdit = (dept) => {
    setForm({ name: dept.name, code: dept.code, head: dept.head });
    setError('');
    setModal({ isOpen: true, type: 'edit', department: dept });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (modal.type === 'add') {
        const newDept = await departmentService.create(form);
        setDepartments((prev) => [...prev, newDept]);
      } else {
        const updated = await departmentService.update(modal.department.id, form);
        setDepartments((prev) =>
          prev.map((d) => (d.id === modal.department.id ? { ...d, ...updated } : d))
        );
      }
      setModal({ isOpen: false, type: 'add', department: null });
    } catch (err) {
      setError('Operation failed. Please verify department details.');
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete.departmentId) return;
    try {
      await departmentService.delete(confirmDelete.departmentId);
      setDepartments(departments.filter((d) => d.id !== confirmDelete.departmentId));
    } catch (err) {
      console.error('Error deleting department:', err);
    }
  };

  const columns = [
    { field: 'name', header: 'Department Name', sortable: true, render: (row) => (
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
          <FaBuilding />
        </div>
        <span className="font-semibold text-gray-900 dark:text-white">{row.name}</span>
      </div>
    )},
    { field: 'code', header: 'Code', sortable: true },
    { field: 'head', header: 'Department Head', sortable: true },
    { field: 'employeeCount', header: 'Active Staff', sortable: true, render: (row) => (
      <span>{row.employeeCount || 0} employees</span>
    )},
  ];

  if (loading) return <Loader size="large" />;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Departments Management</h1>
          <p className="text-xs text-gray-400 dark:text-gray-500">Create, monitor, and scale corporate operational units.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition shadow-md shadow-blue-500/10 focus:outline-none"
        >
          <FaPlus />
          <span>Add Department</span>
        </button>
      </div>

      {/* Departments Table */}
      <DataTable
        columns={columns}
        data={departments}
        itemsPerPage={5}
        actions={(row) => (
          <>
            <button
              onClick={() => handleOpenEdit(row)}
              className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition"
              title="Edit Department"
            >
              <FaEdit className="w-4 h-4" />
            </button>
            <button
              onClick={() => setConfirmDelete({ isOpen: true, departmentId: row.id })}
              className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 rounded transition"
              title="Delete Department"
            >
              <FaTrash className="w-4 h-4" />
            </button>
          </>
        )}
      />

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ isOpen: false, type: 'add', department: null })}
        title={modal.type === 'add' ? 'Add Department' : 'Edit Department'}
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="deptName">
              Department Name
            </label>
            <input
              id="deptName"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="e.g. Marketing"
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="deptCode">
              Department Code
            </label>
            <input
              id="deptCode"
              type="text"
              required
              value={form.code}
              onChange={(e) => setForm((prev) => ({ ...prev, code: e.target.value }))}
              placeholder="e.g. MKT"
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="deptHead">
              Department Head
            </label>
            <input
              id="deptHead"
              type="text"
              required
              value={form.head}
              onChange={(e) => setForm((prev) => ({ ...prev, head: e.target.value }))}
              placeholder="e.g. Sarah Wilson"
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
            />
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-150 dark:border-gray-700">
            <button
              type="button"
              onClick={() => setModal({ isOpen: false, type: 'add', department: null })}
              className="px-4 py-2 border border-gray-350 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {modal.type === 'add' ? 'Create' : 'Save'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={confirmDelete.isOpen}
        onClose={() => setConfirmDelete({ isOpen: false, departmentId: null })}
        onConfirm={handleDelete}
        title="Confirm Department Deletion"
        message="Are you sure you want to delete this department? Doing so may leave active staff members department-less."
      />
    </div>
  );
};

export default Departments;
