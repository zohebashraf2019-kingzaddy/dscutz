"use client";
import { Minus, Plus } from "lucide-react";
import { MAX_QTY } from "@/lib/products";

export function Qty({ value, onChange, label, min = 1 }: { value: number; onChange: (n: number) => void; label: string; min?: number }) {
  const b = "grid size-11 place-items-center hover:bg-current/10 disabled:opacity-35";
  return (
    <div className="inline-flex items-center border border-current/40" role="group" aria-label={`Quantity, ${label}`}>
      <button type="button" className={b} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="One fewer"><Minus size={16} /></button>
      <span className="w-8 text-center tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className={b} onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="One more"><Plus size={16} /></button>
    </div>
  );
}
