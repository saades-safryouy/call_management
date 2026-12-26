import React from 'react';
import BrandLogo from '../../components/brand/BrandLogo';

/**
 * Candidate footer — careers-portal style.
 */
const Footer = () => (
  <footer className="border-t-2 border-orange-500 bg-zinc-800">
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <BrandLogo dark subtitle="Careers Portal" />
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-zinc-400">
          <span className="cursor-default hover:text-orange-600">About</span>
          <span className="cursor-default hover:text-orange-600">Life at AWB</span>
          <span className="cursor-default hover:text-orange-600">Privacy</span>
          <span className="cursor-default hover:text-orange-600">Contact</span>
        </nav>
      </div>
      <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} Attijariwafa Bank. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
