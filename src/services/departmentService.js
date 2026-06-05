import API from './api';
import { ENDPOINTS } from '../config/endpoints';

const DEFAULT_DEPARTMENTS = [
  { id: '1', name: 'Engineering', code: 'ENG', head: 'Michael Brown', employeeCount: 45 },
  { id: '2', name: 'Human Resources', code: 'HR', head: 'Jane Smith', employeeCount: 12 },
  { id: '3', name: 'Marketing', code: 'MKT', head: 'Sarah Wilson', employeeCount: 20 },
  { id: '4', name: 'Design', code: 'DSN', head: 'David Lee', employeeCount: 15 },
  { id: '5', name: 'Sales', code: 'SLS', head: 'John Doe', employeeCount: 36 },
];

const getLocalDepartments = () => {
  const data = localStorage.getItem('thiran360_departments');
  if (!data) {
    localStorage.setItem('thiran360_departments', JSON.stringify(DEFAULT_DEPARTMENTS));
    return DEFAULT_DEPARTMENTS;
  }
  return JSON.parse(data);
};

const saveLocalDepartments = (departments) => {
  localStorage.setItem('thiran360_departments', JSON.stringify(departments));
};

export const departmentService = {
  getAll: async () => {
    try {
      const response = await API.get(ENDPOINTS.DEPARTMENTS);
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, using local storage for departments.', error);
      return getLocalDepartments();
    }
  },

  create: async (departmentData) => {
    try {
      const response = await API.post(ENDPOINTS.DEPARTMENTS, departmentData);
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, creating department in local storage.', error);
      const list = getLocalDepartments();
      const newDept = { id: Date.now().toString(), employeeCount: 0, ...departmentData };
      list.push(newDept);
      saveLocalDepartments(list);
      return newDept;
    }
  },

  update: async (id, departmentData) => {
    try {
      const response = await API.put(ENDPOINTS.DEPARTMENT(id), departmentData);
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, updating department ID: ${id} in local storage.`, error);
      let list = getLocalDepartments();
      list = list.map(dept => dept.id === id ? { ...dept, ...departmentData } : dept);
      saveLocalDepartments(list);
      return { id, ...departmentData };
    }
  },

  delete: async (id) => {
    try {
      const response = await API.delete(ENDPOINTS.DEPARTMENT(id));
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, deleting department ID: ${id} from local storage.`, error);
      let list = getLocalDepartments();
      list = list.filter(dept => dept.id !== id);
      saveLocalDepartments(list);
      return { success: true };
    }
  }
};
