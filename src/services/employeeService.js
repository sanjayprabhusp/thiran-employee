import API from './api';

const DEFAULT_EMPLOYEES = [
  { id: '1', name: 'John Doe', email: 'john@thiran360.ai', role: 'employee', department: 'Engineering', status: 'Active', phone: '+1 234 567 890', joiningDate: '2024-01-15', salary: 85000 },
  { id: '2', name: 'Jane Smith', email: 'jane@thiran360.ai', role: 'admin', department: 'HR', status: 'Active', phone: '+1 987 654 321', joiningDate: '2023-06-10', salary: 95000 },
  { id: '3', name: 'Michael Brown', email: 'michael@thiran360.ai', role: 'employee', department: 'Engineering', status: 'Active', phone: '+1 456 789 012', joiningDate: '2024-03-01', salary: 90000 },
  { id: '4', name: 'Sarah Wilson', email: 'sarah@thiran360.ai', role: 'employee', department: 'Marketing', status: 'On Leave', phone: '+1 567 890 123', joiningDate: '2024-02-18', salary: 72000 },
  { id: '5', name: 'David Lee', email: 'david@thiran360.ai', role: 'employee', department: 'Design', status: 'Active', phone: '+1 678 901 234', joiningDate: '2024-05-20', salary: 78000 },
];

const getLocalEmployees = () => {
  const data = localStorage.getItem('thiran360_employees');
  if (!data) {
    localStorage.setItem('thiran360_employees', JSON.stringify(DEFAULT_EMPLOYEES));
    return DEFAULT_EMPLOYEES;
  }
  return JSON.parse(data);
};

const saveLocalEmployees = (employees) => {
  localStorage.setItem('thiran360_employees', JSON.stringify(employees));
};

export const employeeService = {
  getAll: async () => {
    try {
      const response = await API.get(ENDPOINTS.EMPLOYEES);
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, using local storage for employees.', error);
      return getLocalEmployees();
    }
  },

  getById: async (id) => {
    try {
      const response = await API.get(ENDPOINTS.EMPLOYEE(id));
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, fetching local employee ID: ${id}`);
      const list = getLocalEmployees();
      return list.find(emp => emp.id === id) || null;
    }
  },

  create: async (employeeData) => {
    try {
      const response = await API.post(ENDPOINTS.EMPLOYEES, employeeData);
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, creating employee in local storage.', error);
      const list = getLocalEmployees();
      const newEmp = { id: Date.now().toString(), ...employeeData };
      list.push(newEmp);
      saveLocalEmployees(list);
      return newEmp;
    }
  },

  update: async (id, employeeData) => {
    try {
      const response = await API.put(ENDPOINTS.EMPLOYEE(id), employeeData);
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, updating employee ID: ${id} in local storage.`, error);
      let list = getLocalEmployees();
      list = list.map(emp => emp.id === id ? { ...emp, ...employeeData } : emp);
      saveLocalEmployees(list);
      return { id, ...employeeData };
    }
  },

  delete: async (id) => {
    try {
      const response = await API.delete(ENDPOINTS.EMPLOYEE(id));
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, deleting employee ID: ${id} from local storage.`, error);
      let list = getLocalEmployees();
      list = list.filter(emp => emp.id !== id);
      saveLocalEmployees(list);
      return { success: true };
    }
  },

  search: async (query) => {
    try {
      const response = await API.get(`/api/employees/search?q=${query}`);
      return response.data;
    } catch (error) {
      const list = getLocalEmployees();
      const queryLower = query.toLowerCase();
      return list.filter(emp => 
        emp.name.toLowerCase().includes(queryLower) ||
        emp.email.toLowerCase().includes(queryLower) ||
        emp.department.toLowerCase().includes(queryLower)
      );
    }
  },

  getByDepartment: async (department) => {
    try {
      const response = await API.get(`/api/employees/department/${department}`);
      return response.data;
    } catch (error) {
      const list = getLocalEmployees();
      return list.filter(emp => emp.department === department);
    }
  }
};
