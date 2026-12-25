
import IconButton from "../common/IconButton";

interface TopbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

function Topbar({ theme, onToggleTheme }: TopbarProps) {
  return (
    <header className="docs-topbar">
      <div className="breadcrumbs">
        <span>nginz</span>
        <span className="breadcrumb-icon">/</span>
        <strong>Documentation</strong>
      </div>

      <div className="topbar-actions">
        <a
          className="github-link"
          href="https://github.com/jefrin26/nginz"
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>

        <IconButton
          label="Toggle theme"
          onClick={onToggleTheme}
        >
          {theme === "dark" ? "☀" : "☾"}
        </IconButton>
      </div>
    </header>
  );
}

export default Topbar;
