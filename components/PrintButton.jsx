'use client';

/** Triggers the browser print dialog, where "Save as PDF" is available. */
export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
    >
      Print / Save as PDF
    </button>
  );
}
