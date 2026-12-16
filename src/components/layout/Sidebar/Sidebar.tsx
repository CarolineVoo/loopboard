import { NavLink } from "react-router-dom";
import "./Sidebar.css";

interface SideBarProps {
  isOpen: boolean;
  onClose: () => void;
}

function Sidebar({ isOpen, onClose }: SideBarProps) {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <nav>
        <NavLink
          to="/overview"
          onClick={onClose}
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <div className="sidebar-icon icon-overview"></div>
          <span>Overview</span>
        </NavLink>
        <NavLink 
          to="/settings" 
          onClick={onClose} 
          className="sidebar-link">
            <div className="sidebar-icon icon-settings"></div>
            <span>Settings</span>
        </NavLink>
        <NavLink 
          to="/stats" 
          onClick={onClose} 
          className="sidebar-link">
            <div className="sidebar-icon icon-stats"></div>
            <span>Stats</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
