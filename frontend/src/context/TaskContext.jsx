import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const { user } = useAuth();

  // Fetch tasks when user logs in
  useEffect(() => {
    if (user) {
      axios.get('/api/tasks')
        .then(res => setTasks(res.data))
        .catch(err => console.error('Failed to fetch tasks', err));
    } else {
      setTasks([]);
    }
  }, [user]);

  const addTask = async (task) => {
    try {
      const res = await axios.post('/api/tasks', task);
      setTasks([res.data, ...tasks]);
    } catch (error) {
      console.error('Failed to add task', error);
    }
  };

  const updateTask = async (id, updates) => {
    // Optimistic update
    const previousTasks = [...tasks];
    setTasks(tasks.map(task => task.id === id ? { ...task, ...updates } : task));

    try {
      const res = await axios.put(`/api/tasks/${id}`, updates);
      setTasks(currentTasks => currentTasks.map(t => t.id === id ? res.data : t));
    } catch (error) {
      console.error('Failed to update task', error);
      setTasks(previousTasks); // rollback
    }
  };

  const deleteTask = async (id) => {
    const previousTasks = [...tasks];
    setTasks(tasks.filter(task => task.id !== id));

    try {
      await axios.delete(`/api/tasks/${id}`);
    } catch (error) {
      console.error('Failed to delete task', error);
      setTasks(previousTasks); // rollback
    }
  };

  const addSubtask = async (taskId, subtask) => {
    try {
      const res = await axios.post(`/api/tasks/${taskId}/subtasks`, subtask);
      setTasks(tasks.map(t => t.id === taskId ? res.data : t));
    } catch (error) {
      console.error('Failed to add subtask', error);
    }
  };

  const updateSubtask = async (taskId, subtaskId, updates) => {
    try {
      const res = await axios.put(`/api/tasks/${taskId}/subtasks/${subtaskId}`, updates);
      setTasks(tasks.map(t => t.id === taskId ? res.data : t));
    } catch (error) {
      console.error('Failed to update subtask', error);
    }
  };

  const deleteSubtask = async (taskId, subtaskId) => {
    try {
      const res = await axios.delete(`/api/tasks/${taskId}/subtasks/${subtaskId}`);
      setTasks(tasks.map(t => t.id === taskId ? res.data : t));
    } catch (error) {
      console.error('Failed to delete subtask', error);
    }
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      addTask,
      updateTask,
      deleteTask,
      addSubtask,
      updateSubtask,
      deleteSubtask
    }}>
      {children}
    </TaskContext.Provider>
  );
};