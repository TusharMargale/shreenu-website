import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDv6vLg_ymxtGzQ1_FNeyLQaJsLbch4RJI",
  authDomain: "shreenu-portfolio.firebaseapp.com",
  projectId: "shreenu-portfolio",
  storageBucket: "shreenu-portfolio.firebasestorage.app",
  messagingSenderId: "568448396446",
  appId: "1:568448396446:web:113ecadf59110235f91f8f",
  measurementId: "G-9CFY1BEGMR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
