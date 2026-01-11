import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC1Q_rYvraiyqDzagicVV5Gn5CI43ggusg",
  authDomain: "pakur-mart.firebaseapp.com",
  projectId: "pakur-mart",
  storageBucket: "pakur-mart.firebasestorage.app",
  messagingSenderId: "156313586096",
  appId: "1:156313586096:web:de953d21736f7442a22e75",
  measurementId: "G-6QL52W7YVW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

export default app;
