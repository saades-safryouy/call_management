import React from 'react';
import { NavLink } from 'react-router-dom';
import { LogOut, ChevronLeft, ChevronRight, X } from 'lucide-react';
import BrandLogo from '../../components/brand/BrandLogo';
import useAuth from '../../hooks/useAuth';

/**
 * Employee sidebar — collapsible on desktop, slide-over drawer on mobile.
 */
const Sidebar = ({ nav, collapsed, onToggleCollapse, mobileOpen, onCloseMobile }) => {
  const { user, logout } = useAuth();
  const initials = (user?.name || user?.email || 'U').substring(0, 2).toUpperCase();

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-gray-900/50 lg:hidden" onClick={onCloseMobile} />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-zinc-800 shadow-xl transition-all duration-300 lg:static lg:z-auto lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } ${collapsed ? 'lg:w-20' : 'lg:w-64'}`}
      >
        {/* Brand */}
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
          <BrandLogo dark compact={collapsed} subtitle="Call Management" />
          <button
            onClick={onCloseMobile}
            className="rounded-md p-1 text-zinc-400 hover:bg-white/10 lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onCloseMobile}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `group flex items-center rounded-lg px-3 py-2.5 transition-all ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <item.icon className={`h-5 w-5 flex-shrink-0 ${collapsed ? 'mx-auto' : 'mr-3'}`} />
              {!collapsed && <span className="text-sm font-semibold">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* User + logout */}
        <div className="mt-auto border-t border-white/10 bg-zinc-900/40 p-3">
          {!collapsed && (
            <div className="mb-3 flex items-center gap-3 px-1">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">{user?.name || user?.email}</p>
                <p className="text-xs font-medium uppercase tracking-tight text-zinc-500">{user?.role}</p>
              </div>
            </div>
          )}
          <button
            onClick={logout}
            className="flex w-full items-center rounded-lg px-3 py-2 text-zinc-400 transition-all hover:bg-white/10 hover:text-white"
            title="Sign out"
          >
            <LogOut className={`h-5 w-5 flex-shrink-0 ${collapsed ? 'mx-auto' : 'mr-3'}`} />
            {!collapsed && <span className="text-sm font-bold">Sign out</span>}
          </button>
        </div>

        {/* Desktop collapse toggle */}
        <button
          onClick={onToggleCollapse}
          className="absolute -right-3 top-20 hidden h-6 w-6 items-center justify-center rounded-full border bg-white shadow-md hover:bg-gray-50 lg:flex"
          aria-label="Toggle sidebar"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4 text-gray-600" />
          ) : (
            <ChevronLeft className="h-4 w-4 text-gray-600" />
          )}
        </button>
      </aside>
    </>
  );
};

export default Sidebar;
