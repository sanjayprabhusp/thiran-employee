import React, { createContext, useContext, useState, useEffect } from 'react';

// Simple auth context using localStorage for persistence
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Load user from localStorage on mount
    const stored = localStorage.getItem('thiran360_user');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = async (username, password) => {
    // Hard‑coded admin credential, in real app call backend
    if (username === 'admin360' && password === 'admin360@ai') {
      const adminUser = { username, role: 'admin', token: 'demo-admin-token' };
      setUser(adminUser);
      localStorage.setItem('thiran360_user', JSON.stringify(adminUser));
      return { success: true };
    }
    // For employee login, check stored employees
    const storedEmployees = JSON.parse(localStorage.getItem('thiran360_registered_users') || '[]');
    const employee = storedEmployees.find(u => u.username === username && u.password === password);
    if (employee) {
      const employeeUser = { username, role: 'employee', token: 'demo-employee-token', profile: employee };
      setUser(employeeUser);
      localStorage.setItem('thiran360_user', JSON.stringify(employeeUser));
      return { success: true };
    }
    // Fallback: invalid credentials
    return { success: false, message: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('thiran360_user');
  };

  const registerEmployee = (employeeData) => {
    const stored = JSON.parse(localStorage.getItem('thiran360_registered_users') || '[]');
    stored.push(employeeData);
    localStorage.setItem('thiran360_registered_users', JSON.stringify(stored));
    return { success: true };
  };

  const value = { user, login, logout, registerEmployee };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
