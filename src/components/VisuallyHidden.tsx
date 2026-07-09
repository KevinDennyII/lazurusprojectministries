import type { ReactNode } from "react";

interface VisuallyHiddenProps {
  children: ReactNode;
  as?: "span" | "label" | "h1";
  htmlFor?: string;
}

/** Accessible off-screen text — replaces repeated sr-only patterns */
export function VisuallyHidden({
  children,
  as: Tag = "span",
  htmlFor,
}: VisuallyHiddenProps) {
  return (
    <Tag className="sr-only" {...(htmlFor ? { htmlFor } : {})}>
      {children}
    </Tag>
  );
}
