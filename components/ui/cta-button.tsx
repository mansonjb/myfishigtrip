import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  className?: string;
  rel?: string;
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  external,
  className,
  rel,
}: Props) {
  const base =
    "inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-medium transition-colors";
  const styles =
    variant === "primary"
      ? "bg-accent text-white hover:bg-accent/90"
      : variant === "secondary"
      ? "bg-navy text-white hover:bg-navy/90"
      : "bg-transparent text-navy border border-navy/15 hover:bg-navy/5";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel={rel ?? "nofollow sponsored noopener"}
        className={cn(base, styles, className)}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(base, styles, className)}>
      {children}
    </Link>
  );
}
