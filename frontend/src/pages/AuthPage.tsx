import { FormEvent, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { useAuth } from '../context/AuthContext';

export const AuthPage = () => {
  const isRegister = useLocation().pathname === '/register';
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'admin' | 'sales'>('sales');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    if (isRegister && name.trim().length < 2) return setError('Name must be at least 2 characters.');
    if (!email.includes('@')) return setError('Enter a valid email.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');

    try {
      setLoading(true);
      if (isRegister) await register(name, email, password, role);
      else await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 dark:bg-slate-950">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-soft dark:bg-slate-900">
        <h1 className="text-3xl font-black text-slate-950 dark:text-white">{isRegister ? 'Create account' : 'Welcome back'}</h1>
        <p className="mt-2 text-sm text-slate-500">Use this dashboard to manage sales leads professionally.</p>

        <div className="mt-8 space-y-4">
          {isRegister && <Input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />}
          <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {isRegister && (
            <Select value={role} onChange={(e) => setRole(e.target.value as 'admin' | 'sales')}>
              <option value="sales">Sales User</option>
              <option value="admin">Admin</option>
            </Select>
          )}
        </div>

        {error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-200">{error}</p>}
        <Button disabled={loading} className="mt-6 w-full">{loading ? 'Please wait...' : isRegister ? 'Register' : 'Login'}</Button>
        <p className="mt-6 text-center text-sm text-slate-500">
          {isRegister ? 'Already have an account?' : 'New here?'}{' '}
          <Link className="font-bold text-slate-900 dark:text-white" to={isRegister ? '/login' : '/register'}>
            {isRegister ? 'Login' : 'Register'}
          </Link>
        </p>
      </form>
    </main>
  );
};
