import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  color?: "accent" | "secondary" | "muted" | "white";
  rotate?: "-rotate-3" | "-rotate-2" | "-rotate-1" | "rotate-1" | "rotate-2" | "rotate-3" | "rotate-0";
  className?: string;
}

const colorStyles: Record<string, string> = {
  accent: "bg-neo-accent",
  secondary: "bg-neo-secondary",
  muted: "bg-neo-muted",
  white: "bg-white",
};

export function Badge({
  children,
  color = "secondary",
  rotate = "rotate-0",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border-4 border-black px-3 py-1.5 text-xs font-black uppercase tracking-widest shadow-neo-sm",
        colorStyles[color],
        rotate,
        className
      )}
    >
      {children}
    </span>
  );
}
