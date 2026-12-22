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
              <Icon name="date" color="muted" size={16} />
              <p>Dec 16, 2026</p> {/* Date  */}
            </div>
            <div className="time">
              <Icon name="time" color="muted" size={16} />
              <p>19:07</p> {/* Time  */}
            </div>
          </div>
        </div>
        <div className="delete">
          <button>
            <Icon name="delete" color="muted" size={16} />
          </button>
        </div>
      </div>
      <div className="total-responses">
        <Icon name="users" color="muted" size={21} />
        <p>Total Responses</p>
        <span className="responses-tag">1 248</span>
      </div>
      <div className="stats">
        <div className="stats-item">
          <div className="stats-label">
            <span className="tag">A</span>
            <p>Be Superman</p> {/* Answer A */}
            <p className="percentage">40.8%</p> {/* Prosent */}
            <p className="responses">(403)</p> {/* Total responses A */}
          </div>
          <div className="diagram"></div>
        </div>
        <div className="stats-item">
          <div className="stats-label">
            <span className="tag">B</span>
            <p>Be Batman</p> {/* Answer B */}
            <p className="percentage">59.3%</p> {/* Prosent */}
            <p className="responses">(584)</p> {/* Total responses A */}
          </div>
          <div className="diagram"></div>
        </div>
      </div>
    </div>
  );
}

export default StatsWidgetMobile;
