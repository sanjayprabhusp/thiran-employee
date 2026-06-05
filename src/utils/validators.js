// Validators

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validatePhoneNumber = (phone) => {
  const phoneRegex = /^[\d\s+\-()]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

export const validateUsername = (username) => {
  return username && username.length >= 3 && username.length <= 30;
};

export const validateRequired = (value) => {
  return value !== null && value !== undefined && value !== '';
};

export const validateEmployeeForm = (data) => {
  const errors = {};
  
  if (!validateRequired(data.name)) errors.name = 'Name is required';
  if (!validateRequired(data.email)) errors.email = 'Email is required';
  if (!validateEmail(data.email)) errors.email = 'Invalid email format';
  if (!validateRequired(data.phone)) errors.phone = 'Phone is required';
  if (!validatePhoneNumber(data.phone)) errors.phone = 'Invalid phone format';
  if (!validateRequired(data.department)) errors.department = 'Department is required';
  if (!validateRequired(data.role)) errors.role = 'Role is required';
  if (!validateRequired(data.joiningDate)) errors.joiningDate = 'Joining date is required';
  
  return errors;
};

export const validateLeaveForm = (data) => {
  const errors = {};
  
  if (!validateRequired(data.leaveType)) errors.leaveType = 'Leave type is required';
  if (!validateRequired(data.fromDate)) errors.fromDate = 'From date is required';
  if (!validateRequired(data.toDate)) errors.toDate = 'To date is required';
  if (!validateRequired(data.reason)) errors.reason = 'Reason is required';
  
  return errors;
};
