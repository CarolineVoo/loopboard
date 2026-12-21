import "./StatsWidget.css";
import Icon from "../common/Icon/Icon";

interface StatsWidgetMobileProps {}

function StatsWidgetMobile({}: StatsWidgetMobileProps) {
  return (
    <div className="stats-widget stats-widget-mobile">
      <div className="header">
        <Icon name="question" size={36} />
        <div className="header-content">
          <h3>Would you rather?</h3> {/* Title  */}
          <div className="date-time">
            <div className="date">
              <Icon name="dateDark" size={16} />
              <p>Dec 16, 2026</p> {/* Date  */}
            </div>
            <div className="time">
              <Icon name="timeDark" size={16} />
              <p>19:07</p> {/* Time  */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsWidgetMobile;
