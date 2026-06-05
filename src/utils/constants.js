// Constants

export const ROLES = ['Admin', 'Employee', 'Manager', 'HR'];

export const DEPARTMENTS = [
  'Engineering',
  'Human Resources',
  'Marketing',
  'Sales',
  'Design',
  'Finance',
  'Operations',
  'Support'
];

export const LEAVE_TYPES = [
  'Sick Leave',
  'Casual Leave',
  'Earned Leave',
  'Maternity Leave',
  'Paternity Leave',
  'Unpaid Leave',
  'Festival Leave'
];

export const ATTENDANCE_STATUS = ['Present', 'Absent', 'Late', 'On Leave', 'Half Day'];

export const EMPLOYEE_STATUS = ['Active', 'On Leave', 'Inactive', 'Terminated'];

export const PROJECT_STATUS = ['Planning', 'In Progress', 'On Hold', 'Completed', 'Cancelled'];

export const TASK_PRIORITY = ['Low', 'Medium', 'High', 'Critical'];

export const TASK_STATUS = ['To Do', 'In Progress', 'In Review', 'Done', 'Blocked'];

export const API_BASE_URL = 'https://company-shaping-explode.ngrok-free.dev';

export const DEFAULT_PAGE_SIZE = 10;

export const PAGINATION_SIZES = [5, 10, 15, 20, 50];

export const DATE_FORMAT = 'YYYY-MM-DD';

export const TIME_FORMAT = 'HH:mm:ss';

export const COMPANY_INFO = {
  name: 'Thiran360 AI',
  tagline: 'We Build Digital Experiences',
  website: 'https://thiran360.ai',
  email: 'contact@thiran360.ai',
  phone: '+1 (555) 123-4567',
  address: '123 Tech Street, Silicon Valley, CA 94025',
  establishedYear: 2020
};

export const ADMIN_CREDENTIALS = {
  username: 'admin360',
  password: 'admin360@ai'
};

export const DEMO_CREDENTIALS = {
  username: 'demo@thiran360.ai',
  password: 'demo@123'
};

export const ERROR_MESSAGES = {
  UNAUTHORIZED: 'You are not authorized to access this resource.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'An error occurred on the server. Please try again later.',
  NETWORK_ERROR: 'A network error occurred. Please check your connection.',
  VALIDATION_ERROR: 'Please check the form for errors.',
  LOGIN_ERROR: 'Invalid username or password.',
  SESSION_EXPIRED: 'Your session has expired. Please log in again.',
  PERMISSION_DENIED: 'You do not have permission to perform this action.'
};

export const SUCCESS_MESSAGES = {
  CREATED: 'Successfully created!',
  UPDATED: 'Successfully updated!',
  DELETED: 'Successfully deleted!',
  SAVED: 'Successfully saved!',
  SUBMITTED: 'Successfully submitted!'
};
