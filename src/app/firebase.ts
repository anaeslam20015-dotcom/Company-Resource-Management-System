// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: "AIzaSyA0EdejgaNxSbskkiuDPZXyrFYUAcvOwIU",
  authDomain: "componay-structure.firebaseapp.com",
  projectId: "componay-structure",
  storageBucket: "componay-structure.firebasestorage.app",
  messagingSenderId: "417650021457",
  appId: "1:417650021457:web:404805582daa102fcad470",
  measurementId: "G-KJ7KFD9X0D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
