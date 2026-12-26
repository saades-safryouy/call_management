import React from 'react';

/**
 * Official Attijariwafa Bank emblem + wordmark.
 * `dark` renders white text for dark/grey surfaces (sidebar, footer).
 */
const BrandLogo = ({ dark = false, subtitle = 'Call Management', compact = false }) => (
  <div className="flex items-center gap-2.5 overflow-hidden">
    <img src="/attijariwafa-emblem.svg" alt="Attijariwafa Bank" className="h-9 w-auto flex-shrink-0 rounded-[4px]" />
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
