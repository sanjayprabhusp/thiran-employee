import API from './api';

const getLocalAttendance = () => {
  const data = localStorage.getItem('thiran360_attendance');
  if (!data) {
    const records = [
      { id: '1', employeeId: '1', name: 'John Doe', date: '2026-06-05', checkIn: '09:00 AM', checkOut: '06:00 PM', status: 'Present' },
      { id: '2', employeeId: '2', name: 'Jane Smith', date: '2026-06-05', checkIn: '08:45 AM', checkOut: '05:30 PM', status: 'Present' },
      { id: '3', employeeId: '3', name: 'Michael Brown', date: '2026-06-05', checkIn: '09:15 AM', checkOut: '06:15 PM', status: 'Present' },
      { id: '4', employeeId: '4', name: 'Sarah Wilson', date: '2026-06-05', checkIn: '---', checkOut: '---', status: 'On Leave' },
      { id: '5', employeeId: '5', name: 'David Lee', date: '2026-06-05', checkIn: '09:05 AM', checkOut: '05:55 PM', status: 'Present' },
    ];
    localStorage.setItem('thiran360_attendance', JSON.stringify(records));
    return records;
  }
  return JSON.parse(data);
};

const saveLocalAttendance = (records) => {
  localStorage.setItem('thiran360_attendance', JSON.stringify(records));
};

export const attendanceService = {
  getAll: async () => {
    try {
      const response = await API.get('/api/attendance');
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, using local storage for attendance.', error);
      return getLocalAttendance();
    }
  },

  getByEmployeeId: async (employeeId) => {
    try {
      const response = await API.get(`/api/attendance/employee/${employeeId}`);
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, fetching local attendance for employee: ${employeeId}`);
      const list = getLocalAttendance();
      return list.filter(rec => rec.employeeId === employeeId);
    }
  },

  clockIn: async (employeeId, name) => {
    try {
      const response = await API.post('/api/attendance/clock-in', { employeeId });
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, performing clock-in in local storage.');
      const list = getLocalAttendance();
      const today = new Date().toISOString().split('T')[0];
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      const newRec = {
        id: Date.now().toString(),
        employeeId,
        name,
        date: today,
        checkIn: time,
        checkOut: '---',
        status: 'Present'
      };
      
      list.push(newRec);
      saveLocalAttendance(list);
      return newRec;
    }
  },

  clockOut: async (employeeId) => {
    try {
      const response = await API.post('/api/attendance/clock-out', { employeeId });
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, performing clock-out in local storage.');
      const list = getLocalAttendance();
      const today = new Date().toISOString().split('T')[0];
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      const updatedList = list.map(rec => {
        if (rec.employeeId === employeeId && rec.date === today && rec.checkOut === '---') {
          return { ...rec, checkOut: time };
        }
        return rec;
      });
      
      saveLocalAttendance(updatedList);
      return { success: true };
    }
  },

  getStatus: async (employeeId) => {
    try {
      const response = await API.get(`/api/attendance/status/${employeeId}`);
      return response.data;
    } catch (error) {
      console.warn(`Backend connection failed, getting attendance status for employee: ${employeeId}`);
      const list = getLocalAttendance();
      const today = new Date().toISOString().split('T')[0];
      const todayRecord = list.find(rec => rec.employeeId === employeeId && rec.date === today);
      return {
        clockedIn: !!todayRecord,
        clockedOut: todayRecord ? todayRecord.checkOut !== '---' : false,
        record: todayRecord || null
      };
    }
  }
};
