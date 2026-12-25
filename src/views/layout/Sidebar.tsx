
import { navigationItems } from "../../models/NavigationModel";
interface SidebarProps {
  activePage: string;
  onNavigate: (id: string) => void;
}

function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="docs-sidebar">
      <div className="docs-brand">
        <span className="brand-mark">n</span>

        <div className="brand-text">
          <strong>nginz</strong>
          <small>DOCUMENTATION</small>
        </div>
      </div>

      <nav className="docs-nav">
        <span className="nav-caption">GETTING STARTED</span>

        {navigationItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${
              activePage === item.id ? "nav-active" : ""
            }`}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}

            {activePage === item.id && (
              <span className="nav-active-mark" />
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar-foot">
        <div className="sidebar-live">
          <span className="sidebar-live-label">PROJECT</span>
          <strong>nginz</strong>
          <span className="sidebar-description">
            Edge control plane
          </span>
        </div>

        <div className="system-card">
          <span className="system-dot ok" />
          <div>
            <strong>Documentation</strong>
            <span className="mono">Project guide</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
