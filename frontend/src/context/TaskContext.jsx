import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { taskAPI } from '../api/axios';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';
import { getErrorMessage } from '../utils/helpers';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0, overdue: 0, priorities: {} });
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ status: 'all', search: '', sort: 'newest', priority: '' });

  const fetchTasks = useCallback(async (filterOverride) => {
    setLoading(true);
    try {
      const params = filterOverride || filters;
      const cleanParams = Object.fromEntries(Object.entries(params).filter(([, v]) => v && v !== 'all'));
      const res = await taskAPI.getAll(cleanParams);
      setTasks(res.data.tasks);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await taskAPI.getStats();
      setStats(res.data.stats);
    } catch (err) {
      console.error('Stats fetch error:', err);
    }
  }, []);

  const createTask = useCallback(async (data) => {
    const res = await taskAPI.create(data);
    toast.success('Task created!');
    await Promise.all([fetchTasks(), fetchStats()]);
    return res.data.task;
  }, [fetchTasks, fetchStats]);

  const updateTask = useCallback(async (id, data) => {
    const res = await taskAPI.update(id, data);
    toast.success('Task updated!');
    await Promise.all([fetchTasks(), fetchStats()]);
    return res.data.task;
  }, [fetchTasks, fetchStats]);

  const deleteTask = useCallback(async (id) => {
    await taskAPI.delete(id);
    toast.success('Task deleted!');
    setTasks((prev) => prev.filter((t) => t._id !== id));
    await fetchStats();
  }, [fetchStats]);

  const toggleTask = useCallback(async (id) => {
    const res = await taskAPI.toggle(id);
    setTasks((prev) => prev.map((t) => t._id === id ? res.data.task : t));
    await fetchStats();
  }, [fetchStats]);

  const deleteCompleted = useCallback(async () => {
    const res = await taskAPI.deleteCompleted();
    toast.success(res.data.message);
    await Promise.all([fetchTasks(), fetchStats()]);
  }, [fetchTasks, fetchStats]);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  // Fetch when filters change
  useEffect(() => {
    if (isAuthenticated) {
      fetchTasks(filters);
    }
  }, [filters, isAuthenticated]); // eslint-disable-line

  // Fetch stats on mount
  useEffect(() => {
    if (isAuthenticated) fetchStats();
  }, [isAuthenticated]); // eslint-disable-line

  return (
    <TaskContext.Provider value={{
      tasks, stats, loading, filters,
      fetchTasks, fetchStats, createTask, updateTask, deleteTask, toggleTask, deleteCompleted, updateFilters,
    }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
};

export default TaskContext;
