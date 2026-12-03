import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-3 whitespace-nowrap rounded-full border border-transparent px-5 text-[13px] font-bold transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        default: "bg-[var(--forest)] text-[#f7f8ef] hover:bg-[var(--forest-2)] dark:text-[#17291d]",
        lime: "bg-[var(--lime)] text-[#1c3225] hover:bg-[var(--lime-deep)]",
        outline: "border-[var(--line)] bg-transparent text-[var(--ink)] hover:border-[var(--forest)] hover:bg-[var(--paper-2)]",
        ghost: "border-transparent bg-transparent text-[var(--muted)] hover:bg-[var(--paper-2)] hover:text-[var(--ink)]",
        destructive: "bg-[#a83f34] text-white hover:bg-[#8f332a]",
      },
      size: { default: "px-5", sm: "min-h-[38px] px-3 text-xs", icon: "size-10 min-h-10 p-0" },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
