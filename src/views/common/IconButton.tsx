import type { ReactNode } from "react";

interface IconButtonProps {
  label: string;
  onClick: () => void;
  children: ReactNode;
}

function IconButton({
  label,
  onClick,
  children,
}: IconButtonProps) {
  return (
    <button
      className="icon-button"
      onClick={onClick}
      aria-label={label}
      type="button"
    >
      {children}
    </button>
  );
}

export default IconButton;