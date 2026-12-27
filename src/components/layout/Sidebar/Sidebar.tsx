import { NavLink } from "react-router-dom";
import "./Sidebar.css";
import Icon from "../../common/Icon/Icon";
import logo from "../../../assets/images/logo.png";

interface SideBarProps {
  isOpen: boolean;
  onClose: () => void;
}

function Sidebar({ isOpen, onClose }: SideBarProps) {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="logo">
        <img src={logo} alt="Logo" />
      </div>
      <nav>
        <NavLink
          to="/home"
          onClick={onClose}
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          {({ isActive }) => (
            <>
              <Icon name="home" color={isActive ? "inverse" : "muted"} />
              <span>Home</span>
            </>
          )}
        </NavLink>
        <NavLink
          to="/display-control"
          onClick={onClose}
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          {({ isActive }) => (
            <>
              <Icon name="desktop" color={isActive ? "inverse" : "muted"} />
              <span>Display Control</span>
            </>
          )}
        </NavLink>
        <NavLink to="/settings" onClick={onClose} className="sidebar-link">
          {({ isActive }) => (
            <>
              <Icon name="settings" color={isActive ? "inverse" : "muted"} />
              <span>Settings</span>
            </>
          )}
        </NavLink>
        <NavLink to="/stats" onClick={onClose} className="sidebar-link">
          {({ isActive }) => (
            <>
              <Icon name="stats" color={isActive ? "inverse" : "muted"} />
              <span>Stats</span>
            </>
          )}
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
