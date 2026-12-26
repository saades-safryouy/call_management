import React from 'react';
import { ShieldCheck, PhoneCall, Users } from 'lucide-react';
import BrandLogo from './BrandLogo';

/** Split-screen auth shell: dark grey brand panel + white form panel. */
const AuthShell = ({ title, subtitle, children }) => (
  <div className="flex min-h-screen bg-white">
    {/* Brand panel */}
    <aside className="relative hidden w-[44%] flex-col justify-between overflow-hidden bg-zinc-800 p-10 lg:flex">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="relative inline-flex self-start rounded-2xl bg-white px-5 py-4 shadow-xl">
        <img src="/attijariwafa-logo.svg" alt="Attijariwafa Bank" className="h-24 w-auto" />
      </div>
      <div className="relative space-y-6">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white">
          Calls for applications,<br /><span className="text-orange-500">managed professionally.</span>
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-zinc-400">
          The Attijariwafa Bank platform for publishing calls, receiving candidate
          applications and coordinating HR evaluation — in one secure workspace.
        </p>
        <ul className="space-y-3 text-sm text-zinc-300">
          {[[PhoneCall, 'Publish and track calls for applications'],
            [Users, 'Candidate applications and evaluator assignment'],
            [ShieldCheck, 'Role-based access for Admin, HR, Manager, Evaluator']].map(([Icon, text]) => (
            <li key={text} className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                <Icon className="h-4 w-4 text-orange-400" />
              </span>{text}
            </li>
          ))}
        </ul>
      </div>
      <p className="relative text-xs text-zinc-500">© {new Date().getFullYear()} Attijariwafa Bank — Internal platform</p>
    </aside>

    {/* Form panel */}
    <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-8">
      <div className="w-full max-w-md">
        <div className="mb-8 lg:hidden"><BrandLogo subtitle="Call Management" /></div>
        <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900">{title}</h2>
        <p className="mt-1.5 text-sm text-zinc-500">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </div>
    </main>
  </div>
);

export default AuthShell;
