import "./MobileNavigation.css";

interface MobileNavigationProps {
  onMenuClick: () => void;
}

function MobileNavigation({ onMenuClick }: MobileNavigationProps) {
  return (
    <div className="mobile-nav">
      <button onClick={onMenuClick}>
        <div className="icon-nav"></div>
      </button>
    </div>
  );
}

export default MobileNavigation;
