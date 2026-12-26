import "./StatsWidget.css";
import Icon from "../common/Icon/Icon";
import type { RapidQuestion } from "../../interfaces/rapidQuestion";
import {
  getFormattedDate,
  getFormattedTime,
  getPercentage,
} from "../../utils/stats";

interface StatsWidgetMobileProps {
  question: RapidQuestion;
}

function StatsWidgetMobile({ question }: StatsWidgetMobileProps) {
  const numberOfTotal: number = question.votesA + question.votesB;

  return (
    <div className="stats-widget stats-widget-mobile">
      <div className="header">
        <Icon name="question" size={36} />
        <div className="header-content">
          <h3>{question.question}</h3>
          <div className="date-time">
            <div className="date">
              <Icon name="date" color="muted" size={16} />
              <p>{getFormattedDate(question.createdAt)}</p>
            </div>
            <div className="time">
              <Icon name="time" color="muted" size={16} />
              <p>{getFormattedTime(question.createdAt)}</p>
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
        <span className="responses-tag">{numberOfTotal}</span>
      </div>
      <div className="stats">
        <div className="stats-item">
          <div className="stats-label">
            <span className="tag">A</span>
            <p>{question.optionA}</p>
            <p className="percentage">
              {getPercentage(question.votesA, question)}%
            </p>
            <p className="responses">({question.votesA})</p>
          </div>
          <div
            className="diagram"
            style={
              {
                "--percentage": `${getPercentage(question.votesA, question)}%`,
              } as React.CSSProperties
            }
          ></div>
        </div>
        <div className="stats-item">
          <div className="stats-label">
            <span className="tag">B</span>
            <p>{question.optionB}</p>
            <p className="percentage">
              {getPercentage(question.votesB, question)}%
            </p>
            <p className="responses">({question.votesB})</p>
          </div>
          <div
            className="diagram"
            style={
              {
                "--percentage": `${getPercentage(question.votesB, question)}%`,
              } as React.CSSProperties
            }
          ></div>
        </div>
      </div>
    </div>
  );
}

export default StatsWidgetMobile;
