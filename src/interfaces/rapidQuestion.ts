import type { Timestamp } from "firebase/firestore";

export interface RapidQuestion {
  id: string;
  question: string;
  optionA: string;
  optionB: string;
  votesA: number;
  votesB: number;
  createdAt: Timestamp;
  responses: RapidQuestionResponse[];
}

export interface RapidQuestionResponse {
  answer: "A" | "B";
  answerAt: Timestamp;
}

export interface RapidQuestionInput {
  question: string;
  optionA: string;
  optionB: string;
}