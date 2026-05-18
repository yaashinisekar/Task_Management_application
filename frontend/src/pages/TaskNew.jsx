import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import Toast from '../components/Toast';
import { createTask } from '../api/tasks';
import { useToast } from '../hooks/useToast';

export default function TaskNew() {
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (data) => {
    try {
      await createTask(data);
      toast.success('Task created successfully');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create task');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />
      <Toast />
      <main className="mx-auto max-w-2xl px-4 py-8 md:px-6">
        <h1 className="mb-6 text-2xl font-semibold text-slate-900">New Task</h1>
        <TaskForm onSubmit={handleSubmit} submitLabel="Create Task" />
      </main>
    </div>
  );
}
