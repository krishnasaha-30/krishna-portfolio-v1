"use client";

import { Printer } from "lucide-react";
import { btnOutline } from "@/lib/styles";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className={btnOutline}>
      <Printer className="size-4" />
      Print
    </button>
  );
}
