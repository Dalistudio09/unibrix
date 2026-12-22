import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { site } from "@/content";

type LogoProps = {
  tone?: "on-light" | "on-dark";
  className?: string;
  priority?: boolean;
};

export function Logo({ tone = "on-light", className, priority = false }: LogoProps) {
  const mark = tone === "on-dark" ? "/brand/mark-light-by.webp" : "/brand/mark-by.webp";
  const word = tone === "on-dark" ? "/brand/wordmark-light-by.webp" : "/brand/wordmark-by.webp";

  return (
    <Link
      to="/"
      aria-label={site.name}
      className={cn(
        "flex min-h-11 min-w-0 items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        className,
      )}
    >
      <img
        src={mark}
        alt=""
        width={192}
        height={180}
        className="h-9 w-auto shrink-0"
        draggable={false}
        decoding="async"
        fetchPriority={priority ? "high" : "low"}
      />
      <img
        src={word}
        alt={site.name}
        width={340}
        height={96}
        className="h-5 w-auto max-w-[42vw] sm:h-6"
        draggable={false}
        decoding="async"
        fetchPriority={priority ? "high" : "low"}
      />
    </Link>
  );
}
