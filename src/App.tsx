import DocsLayout from "./views/layout/DocsLayout";
import DocsContent from "./views/documentation/DocsContent";

import { useNavigationViewModel } from "./viewmodels/useNavigationViewModel";
import { useThemeViewModel } from "./viewmodels/useThemeViewModel";

function App() {
  const {
    activePage,
    navigateTo,
  } = useNavigationViewModel();

  const {
    theme,
    toggleTheme,
  } = useThemeViewModel();

  return (
    <DocsLayout
      activePage={activePage}
      onNavigate={navigateTo}
      theme={theme}
      onToggleTheme={toggleTheme}
    >
      <DocsContent />
    </DocsLayout>
  );
}

export default App;