
import type { ReactNode } from "react";

interface CalloutProps {
  title: string;
  children: ReactNode;
}

function Callout({ title, children }: CalloutProps) {
  return (
    <div className="docs-callout">
      <strong>{title}</strong>
      <div>{children}</div>
    </div>
  );
}

export default Callout;
