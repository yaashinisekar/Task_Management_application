import { useState } from 'react';

export default function TaskForm({ initialValues = {}, onSubmit, submitLabel }) {
  const [form, setForm] = useState({
    title: initialValues.title || '',
    description: initialValues.description || '',
    status: initialValues.status || 'TODO',
    priority: initialValues.priority || 'MEDIUM',
    dueDate: initialValues.dueDate ? initialValues.dueDate.slice(0, 10) : ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      title: form.title,
      description: form.description,
      status: form.status,
      priority: form.priority,
      dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : null
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
      <label className="block space-y-2 text-sm text-slate-700">
        <span>Title</span>
        <input name="title" value={form.title} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-400" required />
      </label>
      <label className="block space-y-2 text-sm text-slate-700">
        <span>Description</span>
        <textarea name="description" value={form.description} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-400" rows="4" />
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block space-y-2 text-sm text-slate-700">
          <span>Status</span>
          <select name="status" value={form.status} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-400">
            <option value="TODO">Todo</option>
            <option value="IN_PROGRESS">In progress</option>
            <option value="DONE">Done</option>
          </select>
        </label>
        <label className="block space-y-2 text-sm text-slate-700">
          <span>Priority</span>
          <select name="priority" value={form.priority} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-400">
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </label>
      </div>
      <label className="block space-y-2 text-sm text-slate-700">
        <span>Due date</span>
        <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-400" />
      </label>
      <button type="submit" className="w-full rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
        {submitLabel}
      </button>
    </form>
  );
}
