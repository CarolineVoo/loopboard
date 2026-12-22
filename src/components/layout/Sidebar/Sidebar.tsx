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
          to="/live-display"
          onClick={onClose}
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          {({ isActive }) => (
            <>
              <Icon name={isActive ? "desktopLight" : "desktopDark"} />
              <span>Live Display</span>
            </>
          )}
        </NavLink>
        <NavLink to="/settings" onClick={onClose} className="sidebar-link">
          {({ isActive }) => (
            <>
              <Icon name={isActive ? "settingsLight" : "settingsDark"} />
              <span>Settings</span>
            </>
          )}
        </NavLink>
        <NavLink to="/stats" onClick={onClose} className="sidebar-link">
          {({ isActive }) => (
            <>
              <Icon name={isActive ? "statsLight" : "statsDark"} />
              <span>Stats</span>
            </>
          )}
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
