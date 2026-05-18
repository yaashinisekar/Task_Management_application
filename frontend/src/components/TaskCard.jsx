import { Link } from 'react-router-dom';

const statusMap = {
  TODO: 'Todo',
  IN_PROGRESS: 'In progress',
  DONE: 'Done'
};

export default function TaskCard({ task, onDelete }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{task.title}</h3>
          <p className="mt-2 text-sm text-slate-600">{task.description || 'No description provided.'}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-700">
          {statusMap[task.status]}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <span>Priority: {task.priority}</span>
        {task.dueDate && <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link to={`/tasks/${task.id}/edit`} className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-800">
          Edit
        </Link>
        <button onClick={() => onDelete(task.id)} className="rounded-full border border-rose-300 bg-white px-4 py-2 text-sm text-rose-600 transition hover:bg-rose-50">
          Delete
        </button>
      </div>
    </div>
  );
}
