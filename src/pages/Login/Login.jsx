import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Lock, Mail, AlertCircle, ArrowRight, Eye, EyeOff } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { getRoleHomePath } from '../../utils/constants';
import AuthShell from '../../components/brand/AuthShell';

const inputCls = "block w-full rounded-xl border border-zinc-300 bg-white py-3 pl-11 pr-11 text-sm text-zinc-900 placeholder-zinc-400 transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/15";

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const { login, error, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result.success) {
      const fromPath = location.state?.from?.pathname;
      const target = fromPath && fromPath !== '/' ? fromPath : getRoleHomePath(result.user.role);
      navigate(target, { replace: true });
    }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to the Attijariwafa Bank Call Management platform.">
      <form className="space-y-5" onSubmit={handleSubmit}>
        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-700">
            <AlertCircle className="h-5 w-5 flex-shrink-0" /><span>{error}</span>
          </div>
        )}
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-zinc-700">Email</label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
            <input id="email" type="email" required autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value)} className={inputCls}
              placeholder="votre.nom@attijariwafa.com" />
          </div>
        </div>
        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-zinc-700">Password</label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
            <input id="password" type={showPw ? 'text' : 'password'} required autoComplete="current-password"
              value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls}
              placeholder="••••••••" />
            <button type="button" onClick={() => setShowPw((s) => !s)} aria-label="Toggle password visibility"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:text-zinc-600">
              {showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <button type="submit" disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 active:scale-[0.99] disabled:opacity-50">
          {isLoading
            ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            : <>Sign in <ArrowRight className="h-4 w-4" /></>}
        </button>
        <p className="text-center text-sm text-zinc-500">
          Candidate without an account?{' '}
          <Link to="/register" className="font-bold text-orange-600 hover:text-orange-500">Create one</Link>
        </p>
      </form>
    </AuthShell>
  );
};

export default Login;
