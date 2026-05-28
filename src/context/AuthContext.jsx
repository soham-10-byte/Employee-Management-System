import React, { createContext, useContext, useState, useEffect } from 'react';
import { getLocalEmployees, getLocalAdmin, initializeData } from '../utils/localStorage';

export const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initializeData();
    // Check persisted session
    const savedUser = sessionStorage.getItem('emsUser');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed.user);
      setUserRole(parsed.role);
    }
    setIsLoading(false);
  }, []);

  const login = (email, password) => {
    const admins = getLocalAdmin();
    const employees = getLocalEmployees();

    // Check admin
    const adminMatch = admins.find(
      (a) => a.email === email && a.password === password
    );
    if (adminMatch) {
      const sessionData = { user: adminMatch, role: 'admin' };
      sessionStorage.setItem('emsUser', JSON.stringify(sessionData));
      setUser(adminMatch);
      setUserRole('admin');
      return { success: true, role: 'admin' };
    }

    // Check employee
    const empMatch = employees.find(
      (e) => e.email === email && e.password === password
    );
    if (empMatch) {
      const sessionData = { user: empMatch, role: 'employee' };
      sessionStorage.setItem('emsUser', JSON.stringify(sessionData));
      setUser(empMatch);
      setUserRole('employee');
      return { success: true, role: 'employee' };
    }

    return { success: false };
  };

  const logout = () => {
    sessionStorage.removeItem('emsUser');
    setUser(null);
    setUserRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, userRole, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
