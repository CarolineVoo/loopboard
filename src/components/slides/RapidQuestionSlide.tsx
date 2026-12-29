import type { RapidQuestion } from "../../interfaces/rapidQuestion";
import "./RapidQuestionSlide.css";

interface RapidQuestionSlideProps {
  question: RapidQuestion;
  disabled: boolean;
}

function RapidQuestionSlide({ question }: RapidQuestionSlideProps) {
  return (
    <div className="rapid-question-slide">
      <h2>{question.question}</h2>
      <div className="answers">
        <div className="box-answer answer-a">
          <p>{question.optionA}</p>
        </div>
        <span className="text-or">OR</span>
        <div className="box-answer answer-b">
          <p>{question.optionB}</p>
        </div>
      </div>
    </div>
  );
}

export default RapidQuestionSlide;
