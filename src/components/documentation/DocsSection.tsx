
import type { ReactNode } from "react";

interface DocsSectionProps {
  id: string;
  eyebrow: string;
  title?: string;
  children: ReactNode;
}

function DocsSection({
  id,
  eyebrow,
  title,
  children,
}: DocsSectionProps) {
  return (
    <section id={id} className="docs-section">
      <span className="eyebrow">{eyebrow}</span>

      {title && <h2>{title}</h2>}

      {children}
    </section>
  );
}

export default DocsSection;
