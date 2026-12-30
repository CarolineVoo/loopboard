import {
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  orderBy,
  query,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import type { RapidQuestion } from "../interfaces/rapidQuestion";

export async function getRapidQuestions() {
  const questionRef = collection(db, "rapidQuestions");

  const questions = query(questionRef, orderBy("createdAt", "desc"));

  const snapshot = await getDocs(questions);

  return snapshot.docs.map(
    (doc) =>
      ({
        ...doc.data(),
        id: doc.id,
      }) as RapidQuestion,
  );
}

export async function getRapidQuestion(
  id: string,
): Promise<RapidQuestion | null> {
  const questionRef = doc(db, "rapidQuestions", id);

  const snapshot = await getDoc(questionRef);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    ...snapshot.data(),
    id: snapshot.id,
  } as RapidQuestion;
}

export async function deleteRapidQuestion(id: string) {
  if (!id) return;

  const questionRef = doc(db, "rapidQuestions", id);
  await deleteDoc(questionRef);
}

export async function voteRapidQuestion(id: string, option: "A" | "B") {
  const questionRef = doc(db, "rapidQuestions", id);

  await updateDoc(questionRef, {
    [option === "A" ? "votesA" : "votesB"]: increment(1),
    responses: arrayUnion({
      answer: option,
      answeredAt: Timestamp.now(),
    }),
  });
}
