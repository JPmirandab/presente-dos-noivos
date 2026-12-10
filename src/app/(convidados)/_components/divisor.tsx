import { cn } from "@/lib/utils";

export function Divisor({ className }: { className?: string }) {
  return (
    <div className={cn("flex w-48 items-center gap-3", className)} aria-hidden="true">
      <span className="h-px flex-1 bg-secundaria" />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4 text-secundaria"
      >
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
      <span className="h-px flex-1 bg-secundaria" />
    </div>
  );
}