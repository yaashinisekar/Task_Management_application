import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import Toast from '../components/Toast';
import { fetchTask, updateTask } from '../api/tasks';
import { useToast } from '../hooks/useToast';

export default function TaskEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTask(id)
      .then(setTask)
      .catch(() => toast.error('Task not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      await updateTask(id, data);
      toast.success('Task updated successfully');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update task');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />
      <Toast />
      <main className="mx-auto max-w-2xl px-4 py-8 md:px-6">
        <h1 className="mb-6 text-2xl font-semibold text-slate-900">Edit Task</h1>
        {loading && <p className="text-slate-500">Loading…</p>}
        {!loading && task && (
          <TaskForm initialValues={task} onSubmit={handleSubmit} submitLabel="Save Changes" />
        )}
        {!loading && !task && (
          <p className="text-rose-500">Task could not be loaded.</p>
        )}
      </main>
    </div>
  );
}
