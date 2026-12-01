import React from 'react';

/**
 * Reusable Google AdSense Responsive Slot
 * Replace the inner placeholder with your <ins class="adsbygoogle" ...> code once AdSense approves your site.
 */
export default function AdBanner({ slotLabel = 'Advertisement', className = '' }) {
  return (
    <div className={`my-6 flex flex-col items-center justify-center ${className}`}>
      <span className="mb-1 text-[10px] font-medium uppercase tracking-widest text-slate-400">
        {slotLabel}
      </span>
      <div className="flex min-h-[90px] w-full max-w-4xl items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-100/70 px-4 py-3 text-center text-xs text-slate-400">
        Responsive AdSense Display Banner (728×90 / Auto)
      </div>
    </div>
  );
}