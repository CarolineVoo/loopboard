import Icon from "../../common/Icon/Icon";
import "./MobileNavigation.css";

interface MobileNavigationProps {
  onMenuClick: () => void;
}

function MobileNavigation({ onMenuClick }: MobileNavigationProps) {
  return (
    <div className="mobile-nav">
      <button onClick={onMenuClick}>
        <Icon name="nav" size={28}/>
      </button>
    </div>
  );
}

export default MobileNavigation;
