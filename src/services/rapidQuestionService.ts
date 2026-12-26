import { collection, deleteDoc, doc, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../firebase/firebase";
import type { RapidQuestion } from "../interfaces/rapidQuestion";

export async function getRapidQuestions() {
    const questionRef = collection(db, "rapidQuestions");

    const questions = query(questionRef, orderBy("createdAt", "desc"));

    const snapshot = await getDocs(questions);

    return snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id
    } as RapidQuestion));
}

export async function deleteRapidQuestion(id: string) {
    if (!id) return;

    const questionRef = doc(db, "rapidQuestions", id);
    await deleteDoc(questionRef);
}