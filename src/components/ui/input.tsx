import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;
export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input({ className, type, ...props }, ref) {
  return <input ref={ref} type={type} className={cn("h-12 w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3.5 text-sm text-[var(--ink)] outline-none transition placeholder:text-[var(--muted)] focus-visible:border-[#8eaa60] focus-visible:ring-2 focus-visible:ring-[#8eaa60]/20 disabled:cursor-not-allowed disabled:opacity-60", className)} {...props} />;
});
