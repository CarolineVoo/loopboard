import { useEffect, useState } from "react";
import type { RapidQuestion } from "../../interfaces/rapidQuestion";
import {
  getRapidQuestion,
  voteRapidQuestion,
} from "../../services/rapidQuestionService";
import "./RapidQuestionSlide.css";
import Icon from "../common/Icon/Icon";

interface RapidQuestionSlideProps {
  question: RapidQuestion;
  isInteractive: boolean;
}

function RapidQuestionSlide({
  question,
  isInteractive = true,
}: RapidQuestionSlideProps) {
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [votes, setVotes] = useState({
    votesA: question.votesA,
    votesB: question.votesB,
  });

  const [isVoteA, setIsVoteA] = useState(false);
  const [isVoteB, setIsVoteB] = useState(false);

  const totalVotes = votes.votesA + votes.votesB;

  const percentageA =
    totalVotes > 0 ? Math.round((votes.votesA / totalVotes) * 100) : 0;

  const percentageB = totalVotes > 0 ? 100 - percentageA : 0;

  const handleVote = async (option: "A" | "B") => {
    if (!isInteractive) return;

    setIsLoading(true);

    try {
      await voteRapidQuestion(question.id, option);

      const updatedQuestion = await getRapidQuestion(question.id);

      if (!updatedQuestion) return;

      setIsVoteA(option === "A");
      setIsVoteB(option === "B");

      setVotes({
        votesA: updatedQuestion.votesA,
        votesB: updatedQuestion.votesB,
      });

      setShowResults(true);
    } catch (error) {
      console.error("Failed to register vote:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!showResults) return;

    const timeout = setTimeout(() => {
      setShowResults(false);
      setIsVoteA(false);
      setIsVoteB(false);
    }, 5000);

    return () => clearTimeout(timeout);
  }, [showResults]);

  return (
    <div className="rapid-question-slide">
      <h2>{question.question}</h2>
      <div className="answers">
        <button
          className={`box-answer answer-a ${isVoteA ? "selected": ""}`}
          disabled={!isInteractive || isLoading || showResults}
          onClick={() => handleVote("A")}
        >
          {showResults && <div className="percentage">{percentageA}%</div>}
          {isVoteA && (
            <Icon name="checkmark" color="inverse" className="icon-checkmark" />
          )}
          <p>{question.optionA}</p>
        </button>
        <span className="text-or">OR</span>
        <button
          className={`box-answer answer-b ${isVoteB ? "selected": ""}`}
          disabled={!isInteractive || isLoading || showResults}
          onClick={() => handleVote("B")}
        >
           {showResults && <div className="percentage">{percentageB}%</div>}
          {isVoteB && (
            <Icon name="checkmark" color="inverse" className="icon-checkmark" />
          )}
          <p>{question.optionB}</p>
        </button>
      </div>
    </div>
  );
}

export default RapidQuestionSlide;
