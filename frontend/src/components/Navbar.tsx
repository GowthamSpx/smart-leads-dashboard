import { Moon, Sun, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from './Button';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-slate-900 p-2 text-white dark:bg-white dark:text-slate-900"><Users size={20} /></div>
          <div>
            <p className="font-bold text-slate-950 dark:text-white">Smart Leads</p>
            <p className="text-xs text-slate-500">Lead Management Dashboard</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-slate-600 dark:text-slate-300 sm:inline">{user?.name} · {user?.role}</span>
          <Button variant="secondary" onClick={() => setDark((prev) => !prev)}>{dark ? <Sun size={16} /> : <Moon size={16} />}</Button>
          <Button variant="secondary" onClick={logout}>Logout</Button>
        </div>
      </div>
    </header>
  );
};
