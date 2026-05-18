import { useEffect, useState } from 'react';
import { fetchTasks } from '../api/tasks';
import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:4000', {
  withCredentials: true
});

export const useTasks = (filters = {}) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const result = await fetchTasks(filters);
        setTasks(result);
      } catch (err) {
        setError(err.message || 'Unable to load tasks');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [filters]);

  useEffect(() => {
    socket.emit('join');
    socket.on('taskUpdated', () => {
      fetchTasks(filters).then(setTasks).catch(() => {});
    });
    return () => {
      socket.off('taskUpdated');
    };
  }, [filters]);

  return { tasks, loading, error, setTasks };
};
