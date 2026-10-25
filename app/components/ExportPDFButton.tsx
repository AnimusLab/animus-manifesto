'use client';

import React from 'react';

export default function ExportPDFButton() {
  return (
    <button
      onClick={() => window.print()}
      className="block w-full cursor-pointer border border-line-strong px-4 py-2.5 text-center font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-bone-dim transition-colors hover:border-brass-400 hover:text-brass-200"
    >
      Export dossier PDF
    </button>
  );
}
