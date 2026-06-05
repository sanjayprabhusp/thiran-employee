import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { projectService } from '../services/projectService';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import Loader from '../components/Loader';
import { FaProjectDiagram, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

const Projects = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ isOpen: false, type: 'add', project: null });
  const [confirmDelete, setConfirmDelete] = useState({ isOpen: false, projectId: null });
  const [form, setForm] = useState({ name: '', description: '', department: 'Engineering', status: 'Planning', client: '', deadline: '' });
  const [error, setError] = useState('');

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const data = await projectService.getAll();
      setProjects(data);
    } catch (err) {
      console.error('Error fetching projects:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setForm({ name: '', description: '', department: 'Engineering', status: 'Planning', client: '', deadline: '' });
    setError('');
    setModal({ isOpen: true, type: 'add', project: null });
  };

  const handleOpenEdit = (proj) => {
    setForm({
      name: proj.name,
      description: proj.description,
      department: proj.department,
      status: proj.status,
      client: proj.client || '',
      deadline: proj.deadline || ''
    });
    setError('');
    setModal({ isOpen: true, type: 'edit', project: proj });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (modal.type === 'add') {
        const newProj = await projectService.create(form);
        setProjects((prev) => [...prev, newProj]);
      } else {
        const updated = await projectService.update(modal.project.id, form);
        setProjects((prev) =>
          prev.map((p) => (p.id === modal.project.id ? { ...p, ...updated } : p))
        );
      }
      setModal({ isOpen: false, type: 'add', project: null });
    } catch (err) {
      setError('Failed to process project configurations.');
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete.projectId) return;
    try {
      await projectService.delete(confirmDelete.projectId);
      setProjects(projects.filter((p) => p.id !== confirmDelete.projectId));
    } catch (err) {
      console.error('Error deleting project:', err);
    }
  };

  const columns = [
    { field: 'name', header: 'Project Name', sortable: true, render: (row) => (
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center">
          <FaProjectDiagram />
        </div>
        <div>
          <span className="font-semibold text-gray-900 dark:text-white block">{row.name}</span>
          <span className="text-[10px] text-gray-400 block">{row.client}</span>
        </div>
      </div>
    )},
    { field: 'department', header: 'Department', sortable: true },
    { field: 'deadline', header: 'Deadline', sortable: true },
    { field: 'status', header: 'Status', sortable: true, render: (row) => (
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
        row.status === 'Completed' ? 'bg-green-100 text-green-700' :
        row.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
      }`}>
        {row.status}
      </span>
    )},
  ];

  if (loading) return <Loader size="large" />;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Projects Registry</h1>
          <p className="text-xs text-gray-400 dark:text-gray-500">Track company roadmap campaigns, client delivery, and sprints.</p>
        </div>
        {isAdmin && (
          <button
            onClick={handleOpenAdd}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition shadow-md shadow-blue-500/10 focus:outline-none"
          >
            <FaPlus />
            <span>New Project</span>
          </button>
        )}
      </div>

      {/* Projects Table */}
      <DataTable
        columns={columns}
        data={projects}
        itemsPerPage={5}
        actions={isAdmin ? (row) => (
          <>
            <button
              onClick={() => handleOpenEdit(row)}
              className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition"
              title="Edit Project"
            >
              <FaEdit className="w-4 h-4" />
            </button>
            <button
              onClick={() => setConfirmDelete({ isOpen: true, projectId: row.id })}
              className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 rounded transition"
              title="Delete Project"
            >
              <FaTrash className="w-4 h-4" />
            </button>
          </>
        ) : null}
      />

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ isOpen: false, type: 'add', project: null })}
        title={modal.type === 'add' ? 'New Project Entry' : 'Edit Project Details'}
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="projName">
              Project Title
            </label>
            <input
              id="projName"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="e.g. AI Customer Desk"
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="projClient">
              Client / Account
            </label>
            <input
              id="projClient"
              type="text"
              required
              value={form.client}
              onChange={(e) => setForm((prev) => ({ ...prev, client: e.target.value }))}
              placeholder="e.g. AI Partners Inc."
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="projDept">
                Department
              </label>
              <select
                id="projDept"
                value={form.department}
                onChange={(e) => setForm((prev) => ({ ...prev, department: e.target.value }))}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              >
                <option value="Engineering">Engineering</option>
                <option value="HR">HR</option>
                <option value="Marketing">Marketing</option>
                <option value="Design">Design</option>
                <option value="Sales">Sales</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="projStatus">
                Workflow Status
              </label>
              <select
                id="projStatus"
                value={form.status}
                onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              >
                <option value="Planning">Planning</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="projDeadline">
              Delivery Deadline
            </label>
            <input
              id="projDeadline"
              type="date"
              required
              value={form.deadline}
              onChange={(e) => setForm((prev) => ({ ...prev, deadline: e.target.value }))}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="projDesc">
              Short Scope Description
            </label>
            <textarea
              id="projDesc"
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Outline roadmap goals..."
              rows={2}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
            />
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-150 dark:border-gray-700">
            <button
              type="button"
              onClick={() => setModal({ isOpen: false, type: 'add', project: null })}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition text-sm font-semibold"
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
        onClose={() => setConfirmDelete({ isOpen: false, projectId: null })}
        onConfirm={handleDelete}
        title="Confirm Project Deletion"
        message="Are you sure you want to delete this project? Active task cards tied to this project may be archived."
      />
    </div>
  );
};

export default Projects;
