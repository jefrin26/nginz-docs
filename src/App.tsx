
import { useState } from "react";

import DocsLayout from "./components/layout/DocsLayout";
import DocsContent from "./components/documentation/DocsContent";

import { useTheme } from "./hooks/useTheme";

function App() {
  const [activePage, setActivePage] = useState("introduction");

  const { theme, toggleTheme } = useTheme();

  const handleNavigation = (id: string) => {
    setActivePage(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <DocsLayout
      activePage={activePage}
      onNavigate={handleNavigation}
      theme={theme}
      onToggleTheme={toggleTheme}
    >
      <DocsContent />
    </DocsLayout>
  );
}

export default App;
