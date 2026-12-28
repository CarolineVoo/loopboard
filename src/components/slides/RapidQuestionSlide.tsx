import type { RapidQuestion } from "../../interfaces/rapidQuestion";
import "./RapidQuestionSlide.css"

interface RapidQuestionSlideProps {
  question: RapidQuestion;
  disabled: boolean;
}

function RapidQuestionSlide({question}: RapidQuestionSlideProps) {
  return (
    <div className="rapid-question-slide">
      <h2>{question.question}</h2>
    </div>
  );
}

export default RapidQuestionSlide;