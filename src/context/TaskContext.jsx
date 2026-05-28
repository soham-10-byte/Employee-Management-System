import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getLocalEmployees, setLocalEmployees } from '../utils/localStorage';
import { useAuth } from './AuthContext';

export const TaskContext = createContext();

export const useTask = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const { user, userRole } = useAuth();
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    setEmployees(getLocalEmployees());
  }, []);

  // Persist whenever employees change
  useEffect(() => {
    if (employees.length > 0) {
      setLocalEmployees(employees);
    }
  }, [employees]);

  // Get current employee's tasks
  const getMyTasks = useCallback(() => {
    if (!user || userRole !== 'employee') return [];
    const emp = employees.find((e) => e.id === user.id);
    return emp ? emp.tasks : [];
  }, [employees, user, userRole]);

  // Get task stats for an employee
  const getTaskStats = useCallback((employeeId) => {
    const emp = employees.find((e) => e.id === employeeId);
    if (!emp) return { newTask: 0, active: 0, completed: 0, failed: 0 };
    const tasks = emp.tasks;
    return {
      newTask: tasks.filter((t) => t.newTask).length,
      active: tasks.filter((t) => t.active).length,
      completed: tasks.filter((t) => t.completed).length,
      failed: tasks.filter((t) => t.failed).length,
    };
  }, [employees]);

  // Create a new task and assign to employee
  const createTask = useCallback((taskData) => {
    const { assignTo, ...rest } = taskData;
    const newTask = {
      id: `t${Date.now()}`,
      ...rest,
      active: false,
      newTask: true,
      completed: false,
      failed: false,
    };

    setEmployees((prev) =>
      prev.map((emp) =>
        emp.firstName.toLowerCase() === assignTo.toLowerCase() ||
        emp.email.toLowerCase() === assignTo.toLowerCase()
          ? { ...emp, tasks: [...emp.tasks, newTask] }
          : emp
      )
    );
    return true;
  }, []);

  // Update task status
  const updateTaskStatus = useCallback((taskId, status) => {
    // status: 'accept' | 'complete' | 'fail'
    setEmployees((prev) =>
      prev.map((emp) => ({
        ...emp,
        tasks: emp.tasks.map((t) => {
          if (t.id !== taskId) return t;
          if (status === 'accept') {
            return { ...t, active: true, newTask: false };
          } else if (status === 'complete') {
            return { ...t, completed: true, active: false };
          } else if (status === 'fail') {
            return { ...t, failed: true, active: false };
          }
          return t;
        }),
      }))
    );
  }, []);

  // Employee adds their own task
  const addSelfTask = useCallback((taskData) => {
    if (!user || userRole !== 'employee') return false;
    const newTask = {
      id: `t${Date.now()}`,
      ...taskData,
      active: true,
      newTask: false,
      completed: false,
      failed: false,
      selfAdded: true,
    };
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === user.id
          ? { ...emp, tasks: [...emp.tasks, newTask] }
          : emp
      )
    );
    return true;
  }, [user, userRole]);

  // Delete a task (admin)
  const deleteTask = useCallback((employeeId, taskId) => {
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === employeeId
          ? { ...emp, tasks: emp.tasks.filter((t) => t.id !== taskId) }
          : emp
      )
    );
  }, []);

  // All tasks across all employees (for admin view)
  const getAllTasks = useCallback(() => {
    return employees.flatMap((emp) =>
      emp.tasks.map((t) => ({
        ...t,
        employeeName: `${emp.firstName} ${emp.lastName}`,
        employeeId: emp.id,
        employeeRole: emp.role,
      }))
    );
  }, [employees]);

  return (
    <TaskContext.Provider
      value={{
        employees,
        getMyTasks,
        getTaskStats,
        createTask,
        addSelfTask,
        updateTaskStatus,
        deleteTask,
        getAllTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
