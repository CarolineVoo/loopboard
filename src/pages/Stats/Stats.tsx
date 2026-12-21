import PageHeader from "../../components/common/PageHeader/PageHeader";
import StatsWidgetDesktop from "../../components/stats-widget/StatsWidgetDesktop";
import StatsWidgetMobile from "../../components/stats-widget/StatsWidgetMobile";
import "./Stats.css";

function Stats() {
  return (
    <div className="stats">
      <PageHeader
        title="Stats"
        iconType="stats"
        ingress="Track engagement with your Rapid Questions. View the number of responses and the percentage breakdown of each answer."
      />
      <h2>Question History</h2>
      <p className="ingress">A list of all your published rapid questions and their results.</p>
      <StatsWidgetDesktop />
      <StatsWidgetMobile />
      <StatsWidgetMobile />
    </div>
  );
}

export default Stats;
