import { doc, onSnapshot, serverTimestamp, setDoc } from "firebase/firestore";
import type { SlideType } from "../pages/DisplayMode/DisplayMode";
import { db } from "../firebase/firebase";

const displayRef = doc(db, "display", "current");

export async function setActiveSlide(slide: SlideType  | null) {
  await setDoc(
    displayRef,
    {
      activeSlide: slide,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

export function subscribeToDisplay(callback: (slide: SlideType) => void) {
  return onSnapshot(displayRef, (snapshot) => {
    const slide = snapshot.data()?.activeSlide;

    callback(slide === "image" || slide === "rapidQuestion" ? slide : null);
  });
}
