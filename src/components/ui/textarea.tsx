import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ className, ...props }, ref) {
  return <textarea ref={ref} className={cn("min-h-32 w-full rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3.5 py-3 text-sm text-[var(--ink)] outline-none transition placeholder:text-[var(--muted)] focus-visible:border-[#8eaa60] focus-visible:ring-2 focus-visible:ring-[#8eaa60]/20 disabled:cursor-not-allowed disabled:opacity-60", className)} {...props} />;
});
