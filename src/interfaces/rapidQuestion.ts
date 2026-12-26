import type { Timestamp } from "firebase/firestore";

export interface RapidQuestion {
  id: string;
  question: string;
  optionA: string;
  optionB: string;
  votesA: number;
  votesB: number;
  createdAt: Timestamp;
}

export interface RapidQuestionInput {
  question: string;
  optionA: string;
  optionB: string;
}