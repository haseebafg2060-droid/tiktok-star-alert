// Firebase Configuration
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyASpX39e1AIGxtJstssHAJfc-yEXSjr9eA",
  authDomain: "tiktok-star-alert.firebaseapp.com",
  projectId: "tiktok-star-alert",
  storageBucket: "tiktok-star-alert.firebasestorage.app",
  messagingSenderId: "688356963601",
  appId: "1:688356963601:web:f2ab04afb2504ccf3788b0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Authentication
const auth = getAuth(app);

// Cloud Firestore
const db = getFirestore(app);

export { app, auth, db };
