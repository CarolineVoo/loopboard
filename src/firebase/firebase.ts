import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC8KPIq7UA2r-JEjkoDwUfoU4SKG9Hm73Q",
  authDomain: "nas-loop-board-dev.firebaseapp.com",
  projectId: "nas-loop-board-dev",
  storageBucket: "nas-loop-board-dev.firebasestorage.app",
  messagingSenderId: "216443936587",
  appId: "1:216443936587:web:ef7802c9c94fd4197b52ce",
  measurementId: "G-B372TJBN8T"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
