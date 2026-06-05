// Centralized endpoint configuration
export const ENDPOINTS = {
  // Core resources
  EMPLOYEES: '/api/employees',
  EMPLOYEE: (id) => `/api/employees/${id}`,
  PAYROLL: '/api/payroll',
  PAYROLL_BY_EMPLOYEE: (id) => `/api/payroll/employee/${id}`,
  PAYROLL_STATUS: (id) => `/api/payroll/${id}/status`,
  DEPARTMENTS: '/api/departments',
  DEPARTMENT: (id) => `/api/departments/${id}`,
  ROLES: '/api/roles',
  ROLE: (id) => `/api/roles/${id}`,
  LEAVES: '/api/leaves',
  LEAVE_BY_EMPLOYEE: (id) => `/api/leaves/employee/${id}`,
  ATTENDANCE: '/api/attendance',
  PROJECTS: '/api/projects',
  TASKS: '/api/tasks',
  // Extend as needed
};
