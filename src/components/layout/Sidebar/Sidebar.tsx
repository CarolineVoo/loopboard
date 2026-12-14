import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <nav>
        <NavLink
          to="/overview"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <div className="sidebar-icon icon-overview"></div>
          <span>Overview</span>
        </NavLink>
        <NavLink to="/settings" className="sidebar-link">
          <div className="sidebar-icon icon-settings"></div>
          <span>Settings</span>
        </NavLink>
        <NavLink to="/stats" className="sidebar-link">
          <div className="sidebar-icon icon-stats"></div>
          <span>Stats</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
