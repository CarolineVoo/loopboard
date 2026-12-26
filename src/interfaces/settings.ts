import type { Timestamp } from "firebase/firestore";

export interface Settings {
  image: string | null;
  activeQuestionId: string | null;
  updatedAt: Timestamp;
}