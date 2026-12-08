import type { ReactNode } from "react";
import InkFrame from "@/components/InkFrame";

/** A full-height scene inside a bold hand-inked frame. */
export default function Panel({
  id,
  label,
  className = "",
  children,
}: {
  id?: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-label={label} className="panel-wrap">
      <div className={`panel ${className}`}>
        {children}
      </div>
      <InkFrame className="panel-border" />
    </section>
  );
}
