
import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface DocsLayoutProps {
  children: ReactNode;
  activePage: string;
  onNavigate: (id: string) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

function DocsLayout({
  children,
  activePage,
  onNavigate,
  theme,
  onToggleTheme,
}: DocsLayoutProps) {
  return (
    <div className={`docs-shell ${theme}`}>
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
      />

      <div className="docs-workspace">
        <Topbar
          theme={theme}
          onToggleTheme={onToggleTheme}
        />

        {children}
      </div>
    </div>
  );
}

export default DocsLayout;
