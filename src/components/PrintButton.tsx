"use client";

import { PrinterIcon } from "./Icons";

/** Opens the browser's print dialog (where "Save as PDF" lives). */
export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-primary h-10 px-4 text-sm">
      <PrinterIcon width={16} height={16} />
      Print / Save as PDF
    </button>
  );
}
