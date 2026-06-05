import API from './api';

const DEFAULT_LEAVES = [
  { id: '1', employeeId: '3', name: 'Michael Brown', type: 'Sick Leave', startDate: '2026-06-10', endDate: '2026-06-12', days: 3, reason: 'Recovering from flu.', status: 'Pending' },
  { id: '2', employeeId: '4', name: 'Sarah Wilson', type: 'Annual Leave', startDate: '2026-06-01', endDate: '2026-06-05', days: 5, reason: 'Family vacation.', status: 'Approved' },
  { id: '3', employeeId: '5', name: 'David Lee', type: 'Casual Leave', startDate: '2026-05-12', endDate: '2026-05-12', days: 1, reason: 'Personal work at home.', status: 'Rejected' },
];

const getLocalLeaves = () => {
  const data = localStorage.getItem('thiran360_leaves');
  if (!data) {
    localStorage.setItem('thiran360_leaves', JSON.stringify(DEFAULT_LEAVES));
    return DEFAULT_LEAVES;
  }
  return JSON.parse(data);
};

const saveLocalLeaves = (leaves) => {
  localStorage.setItem('thiran360_leaves', JSON.stringify(leaves));
};

export const leaveService = {
  getAll: async () => {
    try {
      const response = await API.get('/api/leaves');
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, using local storage for leaves.', error);
      return getLocalLeaves();
    }
  },

  getByEmployeeId: async (employeeId) => {
    try {
      const response = await API.get(`/api/leaves/employee/${employeeId}`);
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, fetching local leaves for employee: ${employeeId}`);
      const list = getLocalLeaves();
      return list.filter(leave => leave.employeeId === employeeId);
    }
  },

  create: async (leaveData) => {
    try {
      const response = await API.post('/api/leaves', leaveData);
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, creating leave in local storage.', error);
      const list = getLocalLeaves();
      const newLeave = { id: Date.now().toString(), status: 'Pending', ...leaveData };
      list.push(newLeave);
      saveLocalLeaves(list);
      return newLeave;
    }
  },

  updateStatus: async (id, status) => {
    try {
      const response = await API.put(`/api/leaves/${id}/status`, { status });
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, updating leave status ID: ${id} in local storage.`, error);
      let list = getLocalLeaves();
      list = list.map(leave => leave.id === id ? { ...leave, status } : leave);
      saveLocalLeaves(list);
      return { id, status };
    }
  }
};
