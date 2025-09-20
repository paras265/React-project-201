// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAE4kLGzpWBqvwkALgphxdCoKSoWwWEzCg",
  authDomain: "lumei-40c98.firebaseapp.com",
  projectId: "lumei-40c98",
  storageBucket: "lumei-40c98.firebasestorage.app",
  messagingSenderId: "841254950808",
  appId: "1:841254950808:web:43c4c511fecd820d5f3ded",
  measurementId: "G-J36028JR4T"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);