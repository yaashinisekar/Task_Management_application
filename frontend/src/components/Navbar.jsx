import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <Link to="/" className="text-xl font-semibold text-slate-900">
          Task Manager
        </Link>
        <div className="flex items-center gap-3">
          {user && <span className="text-sm text-slate-600">{user.name}</span>}
          <button onClick={handleLogout} className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-700">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
