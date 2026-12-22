import "./StatsWidget.css";
import Icon from "../common/Icon/Icon";

interface StatsWidgetDesktopProps {}

function StatsWidgetDesktop({}: StatsWidgetDesktopProps) {
  return (
    <div className="stats-widget stats-widget-desktop">
      <div className="content">
        <Icon name="question" size={36} />
        <div className="question">
          <h3>Would you rather?</h3> {/* Title  */}
          <div className="answer">
            <span className="tag tag-a">A</span>
            <p>Be Superman</p> {/* Answer A  */}
          </div>
          <div className="answer">
            <span className="tag tag-b">B</span>
            <p>Be Batman</p> {/* Answer B  */}
          </div>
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

        <div className="stats">
          <p className="header-small">Total responses</p>
          <p className="total-responses">1 290</p> {/* Total responses */}
          <div className="stats-content">
            <span className="tag tag-a">A</span>
            <div className="stats-item">
              <div className="stats-label">
                <p>403 responses</p> {/* Total responses A */}
                <p>40.8%</p> {/* Prosent */}
              </div>
              <div className="diagram"></div>
            </div>
          </div>
          <div className="stats-content">
            <span className="tag tag-b">B</span>
            <div className="stats-item">
              <div className="stats-label">
                <p>584 responses</p> {/* Total responses */}
                <p>59.3%</p> {/* Prosent */}
              </div>
              <div className="diagram diagram-b"></div>
            </div>
          </div>
        </div>

        <div className="chart">
          <div className="chart-text">
            <p>59.3%</p> {/* percentage*/}
            <p>B</p> {/* Most total Answer */}
          </div>
          <div className="pie-chart"></div>
        </div>

        <div className="delete">
          <button><Icon name="delete" color="muted" size={18} /></button>
        </div>
      </div>
    </div>
  );
}

export default StatsWidgetDesktop;
