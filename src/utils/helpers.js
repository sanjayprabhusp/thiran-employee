// Helper functions

export const calculateDaysBetween = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2 - d1);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const calculateAttendancePercentage = (presentDays, totalDays) => {
  if (totalDays === 0) return 0;
  return ((presentDays / totalDays) * 100).toFixed(2);
};

export const getStatusColor = (status) => {
  const colorMap = {
    'active': 'green',
    'inactive': 'gray',
    'on leave': 'yellow',
    'terminated': 'red',
    'present': 'green',
    'absent': 'red',
    'late': 'yellow',
    'completed': 'green',
    'in progress': 'blue',
    'pending': 'yellow',
    'cancelled': 'red',
    'planning': 'gray',
    'on hold': 'orange',
    'approved': 'green',
    'rejected': 'red',
    'pending approval': 'yellow'
  };
  return colorMap[status?.toLowerCase()] || 'gray';
};

export const getInitials = (firstName, lastName) => {
  return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
};

export const sortArrayByField = (array, field, order = 'asc') => {
  return [...array].sort((a, b) => {
    const aValue = a[field];
    const bValue = b[field];
    if (aValue < bValue) return order === 'asc' ? -1 : 1;
    if (aValue > bValue) return order === 'asc' ? 1 : -1;
    return 0;
  });
};

export const filterArrayByField = (array, field, value) => {
  return array.filter(item => 
    item[field]?.toString().toLowerCase().includes(value?.toString().toLowerCase())
  );
};

export const groupArrayByField = (array, field) => {
  return array.reduce((result, item) => {
    const key = item[field];
    if (!result[key]) {
      result[key] = [];
    }
    result[key].push(item);
    return result;
  }, {});
};

export const uniqueArray = (array, field) => {
  return [...new Set(array.map(item => item[field]))];
};

export const paginateArray = (array, pageNumber, pageSize) => {
  const startIndex = (pageNumber - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  return array.slice(startIndex, endIndex);
};

export const getTotalPages = (totalItems, pageSize) => {
  return Math.ceil(totalItems / pageSize);
};

export const downloadJSON = (data, filename = 'data.json') => {
  const element = document.createElement('a');
  element.setAttribute('href', `data:text/plain;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`);
  element.setAttribute('download', filename);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

export const downloadCSV = (array, filename = 'data.csv') => {
  if (array.length === 0) return;
  
  const headers = Object.keys(array[0]);
  const csv = [headers.join(','), ...array.map(row => 
    headers.map(header => `"${row[header] || ''}"`).join(',')
  )].join('\n');
  
  const element = document.createElement('a');
  element.setAttribute('href', `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`);
  element.setAttribute('download', filename);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};
