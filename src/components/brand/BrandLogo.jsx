import React from 'react';

/**
 * Attijariwafa Bank wordmark for the Call Management platform.
 * Orange geometric "A" mark + wordmark; `dark` renders white text for
 * dark/grey surfaces (sidebar, login brand panel).
 */
const BrandLogo = ({ dark = false, subtitle = 'Call Management', compact = false }) => (
  <div className="flex items-center gap-2.5 overflow-hidden">
    <svg viewBox="0 0 48 48" className="h-10 w-10 flex-shrink-0" role="img" aria-label="Attijariwafa Bank">
      <rect width="48" height="48" rx="11" fill="#F26522" />
      <path d="M24 9 L38 39 H31.5 L24 21.5 L16.5 39 H10 Z" fill="#fff" />
      <rect x="18.5" y="30" width="11" height="3.4" rx="1.7" fill="#3F3F46" />
    </svg>
    {!compact && (
      <div className="leading-tight">
        <p className={`whitespace-nowrap text-[15px] font-extrabold tracking-tight ${dark ? 'text-white' : 'text-zinc-800'}`}>
          Attijariwafa <span className="font-semibold text-orange-500">bank</span>
        </p>
        {subtitle && (
          <p className={`text-[10px] font-bold uppercase tracking-[0.18em] ${dark ? 'text-zinc-400' : 'text-zinc-500'}`}>
            {subtitle}
          </p>
        )}
      </div>
    )}
  </div>
);

export default BrandLogo;
