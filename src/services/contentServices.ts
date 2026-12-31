import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  writeBatch,
  type DocumentData,
} from "firebase/firestore";
import type { RapidQuestionInput } from "../interfaces/rapidQuestion";
import { db } from "../firebase/firebase";

interface ContentInput {
  image?: string;
  rapidQuestion?: RapidQuestionInput;
}

export async function getContent() {
  const contentRef = doc(db, "content", "current");
  const snapshot = await getDoc(contentRef);

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.data();
}

export async function saveContent(data: ContentInput) {
  const batch = writeBatch(db);
  const contentRef = doc(db, "content", "current");

  const contentData: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };

  if (data.image) {
    contentData.image = data.image;
  }

  if (data.rapidQuestion) {
    const questionRef = doc(collection(db, "rapidQuestions"));

    batch.set(questionRef, {
      ...data.rapidQuestion,
      votesA: 0,
      votesB: 0,
      createdAt: serverTimestamp(),
      responses: [],
    });

    contentData.activeQuestionId = questionRef.id;
  }

  batch.set(contentRef, contentData, { merge: true });
  await batch.commit();
}

export function subscribeToContent(
  callback: (content: DocumentData | null) => void,
) {
  const contentRef = doc(db, "content", "current");

  return onSnapshot(contentRef, (snapshot) => {
    callback(snapshot.exists() ? snapshot.data() : null);
  });
}
