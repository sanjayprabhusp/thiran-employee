import API from './api';

const DEFAULT_PAYROLL = [
  { id: '1', employeeId: '1', name: 'John Doe', month: 'May 2026', basicSalary: 5000, allowances: 500, deductions: 200, netSalary: 5300, status: 'Paid' },
  { id: '2', employeeId: '2', name: 'Jane Smith', month: 'May 2026', basicSalary: 7500, allowances: 800, deductions: 300, netSalary: 8000, status: 'Paid' },
  { id: '3', employeeId: '3', name: 'Michael Brown', month: 'May 2026', basicSalary: 4800, allowances: 400, deductions: 150, netSalary: 5050, status: 'Pending' },
  { id: '4', employeeId: '4', name: 'Sarah Wilson', month: 'May 2026', basicSalary: 4200, allowances: 300, deductions: 100, netSalary: 4400, status: 'Pending' },
  { id: '5', employeeId: '5', name: 'David Lee', month: 'May 2026', basicSalary: 4500, allowances: 350, deductions: 120, netSalary: 4730, status: 'Pending' },
];

const getLocalPayroll = () => {
  const data = localStorage.getItem('thiran360_payroll');
  if (!data) {
    localStorage.setItem('thiran360_payroll', JSON.stringify(DEFAULT_PAYROLL));
    return DEFAULT_PAYROLL;
  }
  return JSON.parse(data);
};

const saveLocalPayroll = (payroll) => {
  localStorage.setItem('thiran360_payroll', JSON.stringify(payroll));
};

export const payrollService = {
  getAll: async () => {
    try {
      const response = await API.get(ENDPOINTS.PAYROLL);
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, using local storage for payroll.', error);
      return getLocalPayroll();
    }
  },

  getByEmployeeId: async (employeeId) => {
    try {
      const response = await API.get(ENDPOINTS.PAYROLL_BY_EMPLOYEE(employeeId));
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, fetching local payroll for employee: ${employeeId}`);
      const list = getLocalPayroll();
      return list.filter(pay => pay.employeeId === employeeId);
    }
  },

  create: async (payrollData) => {
    try {
      const response = await API.post(ENDPOINTS.PAYROLL, payrollData);
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, generating payroll in local storage.', error);
      const list = getLocalPayroll();
      const basic = Number(payrollData.basicSalary || 0);
      const allow = Number(payrollData.allowances || 0);
      const deduct = Number(payrollData.deductions || 0);
      const net = basic + allow - deduct;
      const newPay = { id: Date.now().toString(), status: 'Pending', netSalary: net, ...payrollData };
      list.push(newPay);
      saveLocalPayroll(list);
      return newPay;
    }
  },

  updateStatus: async (id, status) => {
    try {
      const response = await API.put(ENDPOINTS.PAYROLL_STATUS(id), { status });
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, updating payroll status ID: ${id} in local storage.`, error);
      let list = getLocalPayroll();
      list = list.map(pay => pay.id === id ? { ...pay, status } : pay);
      saveLocalPayroll(list);
      return { id, status };
    }
  }
};
