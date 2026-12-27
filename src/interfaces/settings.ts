import type { Timestamp } from "firebase/firestore";

export interface Content {
  image: string | null;
  activeQuestionId: string | null;
  updatedAt: Timestamp;
}