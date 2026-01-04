// src/firebase.js
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDOb5-eiFREq2lgfqfiNJxWJah-n8uyz2I",
  authDomain: "clickmoment-4a16c.firebaseapp.com",
  databaseURL: "https://clickmoment-4a16c-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "clickmoment-4a16c",
  storageBucket: "clickmoment-4a16c.firebasestorage.app",
  messagingSenderId: "477330449628",
  appId: "1:477330449628:web:49e6033e04b5916f444019"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Auth
export const auth = getAuth(app);
