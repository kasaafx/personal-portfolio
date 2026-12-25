import { ViewTransition, type ReactNode } from "react";

/** Fades one page into the next; the navigation bar stays where it is. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
