import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCVJfhDgRZpEIfZACP3qbMGRQSUS5h4E-0",
  authDomain: "wf-sports-ia.firebaseapp.com",
  projectId: "wf-sports-ia",
  storageBucket: "wf-sports-ia.firebasestorage.app",
  messagingSenderId: "269772987541",
  appId: "1:269772987541:web:9608848d81f1b974da8f9c"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app)