import Link from "fumadocs-core/link";
import type { ReactNode } from "react";

interface CardProps {
  title: string;
  href: string;
  children?: ReactNode;
}

export function Card({ title, href, children }: CardProps) {
  return (
    <Link
      href={href}
      className="group not-prose from-fd-card to-fd-muted hover:border-fd-foreground/30 relative flex min-h-36 flex-col gap-3 overflow-hidden border bg-linear-to-b p-6 transition-colors @max-lg:col-span-full"
    >
      <div
        aria-hidden
        className="bg-grid absolute inset-0 opacity-60 transition-opacity group-hover:opacity-100"
      />
      <h3 className="relative font-semibold">{title}</h3>
      <div className="text-fd-muted-foreground relative text-sm">
        {children}
      </div>
    </Link>
  );
}
