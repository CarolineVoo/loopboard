import { collection, doc, serverTimestamp, writeBatch } from "firebase/firestore";
import type { RapidQuestionInput } from "../interfaces/rapidQuestion";
import { db } from "../firebase/firebase";

interface SettingsInput {
    image?: string;
    rapidQuestion?: RapidQuestionInput;
}

export async function saveSettings(data: SettingsInput) {
    const batch = writeBatch(db);
    const settingsRef = doc(db, "settings", "current");

    const settingsData: Record<string, unknown> = {
        updatedAt: serverTimestamp(),
    };

    if (data.image) {
        settingsData.image = data.image;
    }

    if (data.rapidQuestion) {
        const questionRef = doc(collection(db, "rapidQuestions"));

        batch.set(questionRef, {
            ...data.rapidQuestion,
            votesA: 0,
            votesB: 0,
            createdAt: serverTimestamp(),
        });

        settingsData.activeQuestionId = questionRef.id;
    }

    batch.set(settingsRef, settingsData, { merge: true });
    await batch.commit()
}
