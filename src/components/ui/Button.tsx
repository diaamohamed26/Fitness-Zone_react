import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline";
}

export default function Button({
  children,
  href = "#contact",
  variant = "primary",
}: ButtonProps) {
  return (
    <a className={`btn btn-${variant}`} href={href}>
      {children}
      <ArrowUpRight size={18} />
    </a>
  );
}
