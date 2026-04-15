import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDuIaX8rz8VJnYH4c3_ua-V5AWUqgg-xHg",
  authDomain: "tecdevweb-9c554.firebaseapp.com",
  projectId: "tecdevweb-9c554",
  storageBucket: "tecdevweb-9c554.firebasestorage.app",
  messagingSenderId: "969498902753",
  appId: "1:969498902753:web:f08b7e6572b4914089f7a0"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);