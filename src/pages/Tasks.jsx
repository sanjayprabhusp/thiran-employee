import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { taskService } from '../services/taskService';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import Loader from '../components/Loader';
import { FaTasks, FaPlus, FaEdit, FaTrash, FaCheck } from 'react-icons/fa';

const Tasks = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ isOpen: false, type: 'add', task: null });
  const [confirmDelete, setConfirmDelete] = useState({ isOpen: false, taskId: null });
  const [form, setForm] = useState({ title: '', description: '', assignedTo: 'John Doe', projectId: '1', status: 'Pending', priority: 'Medium', deadline: '' });
  const [error, setError] = useState('');

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const data = await taskService.getAll();
      if (isAdmin) {
        setTasks(data);
      } else {
        // Filter personal tasks for employees (John Doe for demo)
        setTasks(data.filter(t => t.assignedTo === 'John Doe' || t.assignedTo === user.username));
      }
    } catch (err) {
      console.error('Error loading tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setForm({ title: '', description: '', assignedTo: 'John Doe', projectId: '1', status: 'Pending', priority: 'Medium', deadline: '' });
    setError('');
    setModal({ isOpen: true, type: 'add', task: null });
  };

  const handleOpenEdit = (task) => {
    setForm({
      title: task.title,
      description: task.description,
      assignedTo: task.assignedTo,
      projectId: task.projectId,
      status: task.status,
      priority: task.priority,
      deadline: task.deadline
    });
    setError('');
    setModal({ isOpen: true, type: 'edit', task });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (modal.type === 'add') {
        const newTask = await taskService.create(form);
        setTasks((prev) => [...prev, newTask]);
      } else {
        const updated = await taskService.update(modal.task.id, form);
        setTasks((prev) =>
          prev.map((t) => (t.id === modal.task.id ? { ...t, ...updated } : t))
        );
      }
      setModal({ isOpen: false, type: 'add', task: null });
    } catch (err) {
      setError('Operation failed. Please verify task parameters.');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const taskObj = tasks.find(t => t.id === id);
      if (taskObj) {
        const updated = await taskService.update(id, { ...taskObj, status: newStatus });
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
      }
    } catch (err) {
      console.error('Error changing task status:', err);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete.taskId) return;
    try {
      await taskService.delete(confirmDelete.taskId);
      setTasks(tasks.filter((t) => t.id !== confirmDelete.taskId));
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  const columns = [
    { field: 'title', header: 'Task Title', sortable: true, render: (row) => (
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center">
          <FaTasks />
        </div>
        <div>
          <span className="font-semibold text-gray-900 dark:text-white block">{row.title}</span>
          <span className="text-[10px] text-gray-400 block">Assigned to: {row.assignedTo}</span>
        </div>
      </div>
    )},
    { field: 'priority', header: 'Priority', sortable: true, render: (row) => (
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
        row.priority === 'High' ? 'bg-red-100 text-red-700' :
        row.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'
      }`}>
        {row.priority}
      </span>
    )},
    { field: 'deadline', header: 'Deadline', sortable: true },
    { field: 'status', header: 'Status', sortable: true, render: (row) => (
      <select
        value={row.status}
        onChange={(e) => handleStatusChange(row.id, e.target.value)}
        className={`px-2.5 py-1 rounded-full text-xs font-bold bg-white border cursor-pointer focus:outline-none ${
          row.status === 'Completed' ? 'border-green-300 text-green-700' :
          row.status === 'In Progress' ? 'border-blue-300 text-blue-700' : 'border-yellow-300 text-yellow-700'
        }`}
      >
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>
    )},
  ];

  if (loading) return <Loader size="large" />;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Assigned Tasks Directory</h1>
          <p className="text-xs text-gray-400 dark:text-gray-500">Track milestones, assign task lists and update task workflow states.</p>
        </div>
        {isAdmin && (
          <button
            onClick={handleOpenAdd}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition shadow-md shadow-blue-500/10 focus:outline-none"
          >
            <FaPlus />
            <span>Create Task</span>
          </button>
        )}
      </div>

      {/* Tasks Table */}
      <DataTable
        columns={columns}
        data={tasks}
        itemsPerPage={5}
        actions={isAdmin ? (row) => (
          <>
            <button
              onClick={() => handleOpenEdit(row)}
              className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition"
              title="Edit Task"
            >
              <FaEdit className="w-4 h-4" />
            </button>
            <button
              onClick={() => setConfirmDelete({ isOpen: true, taskId: row.id })}
              className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 rounded transition"
              title="Delete Task"
            >
              <FaTrash className="w-4 h-4" />
            </button>
          </>
        ) : null}
      />

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ isOpen: false, type: 'add', task: null })}
        title={modal.type === 'add' ? 'Create Task' : 'Edit Task details'}
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="taskTitle">
              Task Title
            </label>
            <input
              id="taskTitle"
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="e.g. Write automation scripts"
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="assignee">
                Assign To
              </label>
              <select
                id="assignee"
                value={form.assignedTo}
                onChange={(e) => setForm((prev) => ({ ...prev, assignedTo: e.target.value }))}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              >
                <option value="John Doe">John Doe</option>
                <option value="Jane Smith">Jane Smith</option>
                <option value="Michael Brown">Michael Brown</option>
                <option value="Sarah Wilson">Sarah Wilson</option>
                <option value="David Lee">David Lee</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="priority">
                Priority
              </label>
              <select
                id="priority"
                value={form.priority}
                onChange={(e) => setForm((prev) => ({ ...prev, priority: e.target.value }))}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="statusSelect">
                Workflow Status
              </label>
              <select
                id="statusSelect"
                value={form.status}
                onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="deadlineInput">
                Deadline
              </label>
              <input
                id="deadlineInput"
                type="date"
                required
                value={form.deadline}
                onChange={(e) => setForm((prev) => ({ ...prev, deadline: e.target.value }))}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="descText">
              Task Details Scope
            </label>
            <textarea
              id="descText"
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Outline steps needed..."
              rows={2}
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm"
            />
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-150 dark:border-gray-700">
            <button
              type="button"
              onClick={() => setModal({ isOpen: false, type: 'add', task: null })}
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
        onClose={() => setConfirmDelete({ isOpen: false, taskId: null })}
        onConfirm={handleDelete}
        title="Confirm Task Deletion"
        message="Are you sure you want to delete this task? This cannot be undone."
      />
    </div>
  );
};

export default Tasks;
