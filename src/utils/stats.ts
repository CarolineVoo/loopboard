import type { Timestamp } from "firebase/firestore";
import type { RapidQuestion } from "../interfaces/rapidQuestion";

export function getFormattedDate(createdAt: Timestamp) {
    const date = createdAt.toDate();
    return date.toLocaleDateString("nb-NO");
}

export function getFormattedTime(createdAt: Timestamp) {
    const date = createdAt.toDate();
    return date.toLocaleTimeString("nb-NO", {
        hour: "2-digit",
        minute: "2-digit",
    });
}

export function getPercentage(totalAnswerLetter: number, question: RapidQuestion): number {
    const totalVotes = question.votesA + question.votesB;

    if (totalVotes <= 0) {
        return 0;
    }

    const totalPercentage =
        (totalAnswerLetter / (question.votesA + question.votesB)) * 100;
    return Number(totalPercentage.toFixed(1));
};
