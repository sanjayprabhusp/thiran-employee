import API from './api';

const DEFAULT_TASKS = [
  { id: '1', title: 'Refactor Tailwind styling helpers', description: 'Consolidate multiple index.css nested selectors to clean utilities.', assignedTo: 'John Doe', projectId: '1', status: 'In Progress', priority: 'High', deadline: '2026-06-12' },
  { id: '2', title: 'Design responsive login layout', description: 'Optimize for mobile viewports and implement glassmorphic wrappers.', assignedTo: 'David Lee', projectId: '1', status: 'Completed', priority: 'Medium', deadline: '2026-06-02' },
  { id: '3', title: 'Integrate state container context', description: 'Hook up AuthProvider and ThemeProvider context modules to main routers.', assignedTo: 'Michael Brown', projectId: '2', status: 'Pending', priority: 'High', deadline: '2026-06-20' },
  { id: '4', title: 'Create automated validation scripts', description: 'Write unit level test verification steps for dashboard components.', assignedTo: 'Jane Smith', projectId: '2', status: 'Pending', priority: 'Low', deadline: '2026-06-30' },
];

const getLocalTasks = () => {
  const data = localStorage.getItem('thiran360_tasks');
  if (!data) {
    localStorage.setItem('thiran360_tasks', JSON.stringify(DEFAULT_TASKS));
    return DEFAULT_TASKS;
  }
  return JSON.parse(data);
};

const saveLocalTasks = (tasks) => {
  localStorage.setItem('thiran360_tasks', JSON.stringify(tasks));
};

export const taskService = {
  getAll: async () => {
    try {
      const response = await API.get('/api/tasks');
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, using local storage for tasks.', error);
      return getLocalTasks();
    }
  },

  create: async (taskData) => {
    try {
      const response = await API.post('/api/tasks', taskData);
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, creating task in local storage.', error);
      const list = getLocalTasks();
      const newTask = { id: Date.now().toString(), ...taskData };
      list.push(newTask);
      saveLocalTasks(list);
      return newTask;
    }
  },

  update: async (id, taskData) => {
    try {
      const response = await API.put(`/api/tasks/${id}`, taskData);
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, updating task ID: ${id} in local storage.`, error);
      let list = getLocalTasks();
      list = list.map(task => task.id === id ? { ...task, ...taskData } : task);
      saveLocalTasks(list);
      return { id, ...taskData };
    }
  },

  delete: async (id) => {
    try {
      const response = await API.delete(`/api/tasks/${id}`);
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, deleting task ID: ${id} from local storage.`, error);
      let list = getLocalTasks();
      list = list.filter(task => task.id !== id);
      saveLocalTasks(list);
      return { success: true };
    }
  }
};
