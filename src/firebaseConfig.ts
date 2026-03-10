// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAyecue46xQIJ9Z0PvN9q0RNH6RQxtGeeQ",
  authDomain: "ea14-b6c54.firebaseapp.com",
  projectId: "ea14-b6c54",
  storageBucket: "ea14-b6c54.firebasestorage.app",
  messagingSenderId: "165712604180",
  appId: "1:165712604180:web:2d2d842a54a29306958b01"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);