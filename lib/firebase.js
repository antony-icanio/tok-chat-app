import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAISB7DT9Kb6mBHadMfdR2LnHocPQeDL1c",
  authDomain: "real-time-chat-app-f2f3f.firebaseapp.com",
  projectId: "real-time-chat-app-f2f3f",
  storageBucket: "real-time-chat-app-f2f3f.firebasestorage.app",
  messagingSenderId: "217465587576",
  appId: "1:217465587576:web:5aceeaec3e02860887ea8d"
};

console.log("Firebase Project ID:", firebaseConfig.projectId);

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
