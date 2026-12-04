import React from 'react';

export default function LogoutLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" role="status" aria-live="polite">
      <div className="bg-slate-700 rounded-lg px-5 py-3 shadow-2xl flex items-center gap-3 whitespace-nowrap">
        <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" aria-hidden="true" />
        <p className="text-white font-medium text-sm">Logging out&hellip;</p>
      </div>
    </div>
  );
}