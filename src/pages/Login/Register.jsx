import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, User as UserIcon, AlertCircle, ArrowRight } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { getRoleHomePath } from '../../utils/constants';
import AuthShell from '../../components/brand/AuthShell';

const inputCls = "block w-full rounded-xl border border-zinc-300 bg-white py-3 pl-11 pr-4 text-sm text-zinc-900 placeholder-zinc-400 transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/15";

/** Candidate registration (role fixed to CANDIDATE). */
const Register = () => {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const { register, error, isLoading } = useAuth();
  const navigate = useNavigate();
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await register({ ...form, roleName: 'CANDIDATE' });
    if (result.success) navigate(getRoleHomePath(result.user.role), { replace: true });
  };

  const field = (id, label, icon, props) => (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-zinc-700">{label}</label>
      <div className="relative">
        {React.createElement(icon, { className: "pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" })}
        <input id={id} required value={form[id]} onChange={set(id)} className={inputCls} {...props} />
      </div>
    </div>
  );

  return (
    <AuthShell title="Create your candidate account" subtitle="Apply to Attijariwafa Bank calls for applications.">
      <form className="space-y-5" onSubmit={handleSubmit}>
        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-700">
            <AlertCircle className="h-5 w-5 flex-shrink-0" /><span>{error}</span>
          </div>
        )}
        <div className="grid grid-cols-2 gap-4">
          {field('firstName', 'First name', UserIcon, { autoComplete: 'given-name', placeholder: 'Sara' })}
          {field('lastName', 'Last name', UserIcon, { autoComplete: 'family-name', placeholder: 'Benali' })}
        </div>
        {field('email', 'Email', Mail, { type: 'email', autoComplete: 'email', placeholder: 'you@example.com' })}
        {field('password', 'Password', Lock, { type: 'password', autoComplete: 'new-password', placeholder: '••••••••' })}
        <button type="submit" disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 active:scale-[0.99] disabled:opacity-50">
          {isLoading
            ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            : <>Create account <ArrowRight className="h-4 w-4" /></>}
        </button>
        <p className="text-center text-sm text-zinc-500">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-orange-600 hover:text-orange-500">Sign in</Link>
        </p>
      </form>
    </AuthShell>
  );
};

export default Register;
