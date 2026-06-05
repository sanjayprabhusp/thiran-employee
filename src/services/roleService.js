import API from './api';

const DEFAULT_ROLES = [
  { id: '1', name: 'Administrator', code: 'ADMIN', description: 'Full access to all systems and settings.', permissions: ['All'] },
  { id: '2', name: 'HR Manager', code: 'HRM', description: 'Access to employees, departments, leave approvals, and payroll.', permissions: ['Employees', 'Leaves', 'Payroll'] },
  { id: '3', name: 'Project Manager', code: 'PM', description: 'Access to project creation, task assignments, and reporting.', permissions: ['Projects', 'Tasks', 'Reports'] },
  { id: '4', name: 'Team Lead', code: 'TL', description: 'Access to team tasks, approvals, and attendance logging.', permissions: ['Tasks', 'Attendance'] },
  { id: '5', name: 'Software Engineer', code: 'SWE', description: 'Access to individual task board, profile, and self attendance.', permissions: ['Profile', 'MyTasks', 'MyAttendance'] },
];

const getLocalRoles = () => {
  const data = localStorage.getItem('thiran360_roles');
  if (!data) {
    localStorage.setItem('thiran360_roles', JSON.stringify(DEFAULT_ROLES));
    return DEFAULT_ROLES;
  }
  return JSON.parse(data);
};

const saveLocalRoles = (roles) => {
  localStorage.setItem('thiran360_roles', JSON.stringify(roles));
};

export const roleService = {
  getAll: async () => {
    try {
      const response = await API.get('/api/roles');
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, using local storage for roles.', error);
      return getLocalRoles();
    }
  },

  create: async (roleData) => {
    try {
      const response = await API.post('/api/roles', roleData);
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, creating role in local storage.', error);
      const list = getLocalRoles();
      const newRole = { id: Date.now().toString(), ...roleData };
      list.push(newRole);
      saveLocalRoles(list);
      return newRole;
    }
  },

  update: async (id, roleData) => {
    try {
      const response = await API.put(`/api/roles/${id}`, roleData);
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, updating role ID: ${id} in local storage.`, error);
      let list = getLocalRoles();
      list = list.map(role => role.id === id ? { ...role, ...roleData } : role);
      saveLocalRoles(list);
      return { id, ...roleData };
    }
  },

  delete: async (id) => {
    try {
      const response = await API.delete(`/api/roles/${id}`);
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, deleting role ID: ${id} from local storage.`, error);
      let list = getLocalRoles();
      list = list.filter(role => role.id !== id);
      saveLocalRoles(list);
      return { success: true };
    }
  }
};
