import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "md" | "lg";
  children: ReactNode;
}

const variantStyles: Record<string, string> = {
  primary: "bg-neo-accent text-neo-ink hover:bg-neo-accent-hover",
  secondary: "bg-neo-secondary text-neo-ink hover:bg-neo-secondary-hover",
  outline: "bg-neo-bg text-neo-ink hover:bg-neo-bg/80",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "btn-press inline-flex items-center justify-center gap-2 border-4 border-black font-bold uppercase tracking-wide shadow-neo-sm",
        size === "lg" ? "h-14 px-8 text-base" : "h-12 px-6 text-sm",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
