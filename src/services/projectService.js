import API from './api';

const DEFAULT_PROJECTS = [
  { id: '1', name: 'Workforce Hub Portal', description: 'Next-gen enterprise HRMS platform dashboard UI and layouts.', department: 'Engineering', status: 'In Progress', client: 'Thiran360 Internal', deadline: '2026-08-30' },
  { id: '2', name: 'Enterprise HRM API Development', description: 'Robust RESTful backend service with JWT auth and database triggers.', department: 'Engineering', status: 'Planning', client: 'Thiran360 Core', deadline: '2026-10-15' },
  { id: '3', name: 'AI Client CRM Portal', description: 'CRM automation interface leveraging Large Language Models for automated email response.', department: 'Design', status: 'Completed', client: 'AI Partners Inc.', deadline: '2026-04-20' },
];

const getLocalProjects = () => {
  const data = localStorage.getItem('thiran360_projects');
  if (!data) {
    localStorage.setItem('thiran360_projects', JSON.stringify(DEFAULT_PROJECTS));
    return DEFAULT_PROJECTS;
  }
  return JSON.parse(data);
};

const saveLocalProjects = (projects) => {
  localStorage.setItem('thiran360_projects', JSON.stringify(projects));
};

export const projectService = {
  getAll: async () => {
    try {
      const response = await API.get('/api/projects');
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, using local storage for projects.', error);
      return getLocalProjects();
    }
  },

  create: async (projectData) => {
    try {
      const response = await API.post('/api/projects', projectData);
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, creating project in local storage.', error);
      const list = getLocalProjects();
      const newProj = { id: Date.now().toString(), ...projectData };
      list.push(newProj);
      saveLocalProjects(list);
      return newProj;
    }
  },

  update: async (id, projectData) => {
    try {
      const response = await API.put(`/api/projects/${id}`, projectData);
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, updating project ID: ${id} in local storage.`, error);
      let list = getLocalProjects();
      list = list.map(proj => proj.id === id ? { ...proj, ...projectData } : proj);
      saveLocalProjects(list);
      return { id, ...projectData };
    }
  },

  delete: async (id) => {
    try {
      const response = await API.delete(`/api/projects/${id}`);
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, deleting project ID: ${id} from local storage.`, error);
      let list = getLocalProjects();
      list = list.filter(proj => proj.id !== id);
      saveLocalProjects(list);
      return { success: true };
    }
  }
};
