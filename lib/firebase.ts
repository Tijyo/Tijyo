import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDI1RTx2pgnxZ164IVUVzs_Kf5LEb6VIHY",
  authDomain: "tijyo-4b009.firebaseapp.com",
  projectId: "tijyo-4b009",
  storageBucket: "tijyo-4b009.firebasestorage.app",
  messagingSenderId: "398903853315",
  appId: "1:398903853315:web:ce1d378e468d4b603ba936"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);
