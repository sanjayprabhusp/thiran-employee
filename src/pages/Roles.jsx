import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { roleService } from '../services/roleService';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

/**
 * Roles Component
 * @description CRUD operations for user roles with permissions management
 * @returns {React.ReactElement} Roles page with list and management modals
 */
const Roles = () => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [formData, setFormData] = useState({ name: '', code: '', description: '', permissions: [] });
  const [formErrors, setFormErrors] = useState({});
  const [submitLoading, setSubmitLoading] = useState(false);

  const availablePermissions = ['All', 'Employees', 'Leaves', 'Payroll', 'Projects', 'Tasks', 'Reports', 'Attendance', 'Profile', 'MyTasks', 'MyAttendance'];

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      setLoading(true);
      const data = await roleService.getAll();
      setRoles(data);
    } catch (err) {
      console.error('Error fetching roles:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddClick = () => {
    setFormData({ name: '', code: '', description: '', permissions: [] });
    setFormErrors({});
    setIsAddModalOpen(true);
  };

  const handleEditClick = (role) => {
    setSelectedRole(role);
    setFormData({
      name: role.name,
      code: role.code,
      description: role.description,
      permissions: role.permissions || []
    });
    setFormErrors({});
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (role) => {
    setSelectedRole(role);
    setIsDeleteModalOpen(true);
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name) errors.name = 'Role name is required';
    if (!formData.code) errors.code = 'Role code is required';
    if (!formData.description) errors.description = 'Description is required';
    if (formData.permissions.length === 0) errors.permissions = 'At least one permission is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const togglePermission = (permission) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  const handleAddSubmit = async () => {
    if (!validateForm()) return;
    setSubmitLoading(true);
    try {
      await roleService.create(formData);
      await fetchRoles();
      setIsAddModalOpen(false);
      setFormData({ name: '', code: '', description: '', permissions: [] });
    } catch (err) {
      console.error('Error creating role:', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEditSubmit = async () => {
    if (!validateForm()) return;
    setSubmitLoading(true);
    try {
      await roleService.update(selectedRole.id, formData);
      await fetchRoles();
      setIsEditModalOpen(false);
      setSelectedRole(null);
    } catch (err) {
      console.error('Error updating role:', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await roleService.delete(selectedRole.id);
      await fetchRoles();
      setIsDeleteModalOpen(false);
      setSelectedRole(null);
    } catch (err) {
      console.error('Error deleting role:', err);
    }
  };

  const filteredRoles = roles.filter(role =>
    role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    role.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { field: 'name', header: 'Role Name', sortable: true },
    { field: 'code', header: 'Code', sortable: true },
    { field: 'description', header: 'Description', sortable: false }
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Roles</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage user roles and permissions</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddClick}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg px-6 py-2.5 font-semibold flex items-center justify-center gap-2 transition"
        >
          <FaPlus /> Add Role
        </motion.button>
      </div>

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search roles by name or code..."
      />

      {filteredRoles.length > 0 ? (
        <DataTable
          columns={columns}
          data={filteredRoles}
          keyField="id"
          itemsPerPage={10}
          actions={true}
        />
      ) : (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400">No roles found</p>
        </div>
      )}

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Role">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Role Name*</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="Administrator"
            />
            {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Role Code*</label>
            <input
                type="text"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="ADMIN"
              />
            {formErrors.code && <p className="text-red-500 text-xs mt-1">{formErrors.code}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Description*</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="Role description"
              rows={3}
            />
            {formErrors.description && <p className="text-red-500 text-xs mt-1">{formErrors.description}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Permissions*</label>
            <div className="grid grid-cols-2 gap-3">
              {availablePermissions.map(permission => (
                <label key={permission} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.permissions.includes(permission)}
                    onChange={() => togglePermission(permission)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{permission}</span>
                </label>
              ))}
            </div>
            {formErrors.permissions && <p className="text-red-500 text-xs mt-1">{formErrors.permissions}</p>}
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition font-medium">Cancel</button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleAddSubmit} disabled={submitLoading} className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 text-white rounded-lg font-medium transition">{submitLoading ? 'Creating...' : 'Create'}</motion.button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Role">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Role Name*</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
            {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Role Code*</label>
            <input type="text" value={formData.code} onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })} className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
            {formErrors.code && <p className="text-red-500 text-xs mt-1">{formErrors.code}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Description*</label>
            <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition" rows={3} />
            {formErrors.description && <p className="text-red-500 text-xs mt-1">{formErrors.description}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Permissions*</label>
            <div className="grid grid-cols-2 gap-3">
              {availablePermissions.map(permission => (
                <label key={permission} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={formData.permissions.includes(permission)} onChange={() => togglePermission(permission)} className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{permission}</span>
                </label>
              ))}
            </div>
            {formErrors.permissions && <p className="text-red-500 text-xs mt-1">{formErrors.permissions}</p>}
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button onClick={() => setIsEditModalOpen(false)} className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition font-medium">Cancel</button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleEditSubmit} disabled={submitLoading} className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 text-white rounded-lg font-medium transition">{submitLoading ? 'Updating...' : 'Update'}</motion.button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteConfirm} title="Delete Role" message="Are you sure you want to delete the role? This action cannot be undone." confirmText="Delete" type="danger" />
    </motion.div>
  );
};

export default Roles;
