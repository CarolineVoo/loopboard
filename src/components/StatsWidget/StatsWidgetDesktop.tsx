import "./StatsWidget.css";
import Icon from "../common/Icon/Icon";
import type { RapidQuestion } from "../../interfaces/rapidQuestion";
import { getFormattedDate, getFormattedTime, getPercentage } from "../../utils/stats";

interface StatsWidgetDesktopProps {
  question: RapidQuestion;
  onDelete: () => void;
}

function StatsWidgetDesktop({ question, onDelete }: StatsWidgetDesktopProps) {
  const formattedDate = getFormattedDate(question.createdAt);
  const formattedTime = getFormattedTime(question.createdAt);

  const numberOfTotal: number = question.votesA + question.votesB;

  const getPieChartPercentage = (): number => {
    let totalVotes = 0;

    if (numberOfTotal <= 0) {
      return totalVotes;
    }

    if (question.votesA > question.votesB) {
      totalVotes = question.votesA;
    } else if (question.votesA < question.votesB) {
      totalVotes = question.votesB;
    } else {
      totalVotes = question.votesA ?? question.votesB;
    }

    return getPercentage(totalVotes, question);
  };

  const getMostAnswerLetter = (): string => {
    let answerLetter = "-";

    if (numberOfTotal <= 0) {
      return answerLetter;
    }

    if (question.votesA > question.votesB) {
      answerLetter = "A";
    } else if (question.votesA < question.votesB) {
      answerLetter = "B";
    } else {
      answerLetter = "A & B";
    }

    return answerLetter;
  };

  return (
    <div className="stats-widget stats-widget-desktop">
      <div className="content">
        <Icon name="question" size={36} />
        <div className="question">
          <h3>{question.question}</h3>
          <div className="answer">
            <span className="tag tag-a">A</span>
            <p>{question.optionA}</p>
          </div>
          <div className="answer">
            <span className="tag tag-b">B</span>
            <p>{question.optionB}</p>
          </div>
          <div className="date-time">
            <div className="date">
              <Icon name="date" color="muted" size={16} />
              <p>{formattedDate}</p>
            </div>
            <div className="time">
              <Icon name="time" color="muted" size={16} />
              <p>{formattedTime}</p>
            </div>
          </div>
        </div>

        <div className="stats">
          <p className="header-small">Total responses</p>
          <p className="total-responses">{numberOfTotal}</p>
          <div className="stats-content">
            <span className="tag tag-a">A</span>
            <div className="stats-item">
              <div className="stats-label">
                <p>{question.votesA} responses</p>
                <p>{getPercentage(question.votesA, question)}%</p>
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
          </div>
          <div className="stats-content">
            <span className="tag tag-b">B</span>
            <div className="stats-item">
              <div className="stats-label">
                <p>{question.votesB} responses</p>
                <p>{getPercentage(question.votesB, question)}%</p>
              </div>
              <div
                className="diagram diagram-b"
                style={
                  {
                    "--percentage": `${getPercentage(question.votesB, question)}%`,
                  } as React.CSSProperties
                }
              ></div>
            </div>
          </div>
        </div>

        <div className="chart">
          <div className="chart-text">
            <p>{getPieChartPercentage()}%</p>
            <p>{getMostAnswerLetter()}</p>
          </div>
          <div
            className={`pie-chart ${numberOfTotal <= 0 && "invalid"}`}
            style={
              {
                "--percentage": `${getPercentage(question.votesA, question)}%`,
              } as React.CSSProperties
            }
          ></div>
        </div>

        <div className="delete">
          <button onClick={onDelete}>
            <Icon name="delete" color="muted" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default StatsWidgetDesktop;
