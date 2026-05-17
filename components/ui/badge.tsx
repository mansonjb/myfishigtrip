import { cn } from "@/lib/utils";

type Variant = "default" | "accent" | "moss" | "navy" | "essential" | "recommended" | "optional";

const variants: Record<Variant, string> = {
  default: "bg-sand text-navy",
  accent: "bg-accent/10 text-accent",
  moss: "bg-moss/10 text-moss",
  navy: "bg-navy/10 text-navy",
  essential: "bg-red-100 text-red-800",
  recommended: "bg-amber-100 text-amber-800",
  optional: "bg-emerald-100 text-emerald-800",
};

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
