import Link from "next/link";
import { action } from "@/content/en/home";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "@/components/home/icons";

// Every button on the page leads to the same place: the free diagnosis form.
export function ActionLink({
  label = action.label,
  href = action.href,
  tone = "violet",
  className,
}: {
  label?: string;
  href?: string;
  tone?: "violet" | "white";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 text-base font-semibold whitespace-nowrap transition",
        tone === "violet" && "bg-violet text-white hover:bg-[#5b21b6]",
        tone === "white" && "bg-white text-ink hover:bg-pearl",
        className,
      )}
    >
      {label}
      <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
    </Link>
  );
}
