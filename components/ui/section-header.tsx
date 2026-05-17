import { cn } from "@/lib/utils";

export function SectionHeader({
  title,
  subtitle,
  className,
  align = "left",
}: {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "mb-6",
        align === "center" ? "text-center" : "text-left",
        className
      )}
    >
      <h2 className="text-2xl md:text-3xl font-display font-semibold text-navy">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2 text-navy/70 max-w-2xl">{subtitle}</p>
      ) : null}
    </div>
  );
}
