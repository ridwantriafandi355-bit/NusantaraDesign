// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBy3_-Fk54K6tLdc7eSNBYBd3h32NTY3oE",
  authDomain: "fullstack-8c138.firebaseapp.com",
  projectId: "fullstack-8c138",
  storageBucket: "fullstack-8c138.firebasestorage.app",
  messagingSenderId: "754377306736",
  appId: "1:754377306736:web:9c719c3639cde73e5bbab5",
  measurementId: "G-4FX12WQ520"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

export { app, db };
