import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCSsnJTq7boOK54X-tzzsi-XUwhMgvKFek",
  authDomain: "tradescope-ai-173bd.firebaseapp.com",
  projectId: "tradescope-ai-173bd",
  storageBucket: "tradescope-ai-173bd.firebasestorage.app",
  messagingSenderId: "385808210761",
  appId: "1:385808210761:web:76245ec3fe6d56b920d898",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);