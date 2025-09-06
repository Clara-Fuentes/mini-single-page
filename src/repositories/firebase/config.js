// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBQUW9-8GkEXkOpKtqBoIh8S08CS2jLzCc",
  authDomain: "mi-todo-list-app.firebaseapp.com",
  projectId: "mi-todo-list-app",
  storageBucket: "mi-todo-list-app.firebasestorage.app",
  messagingSenderId: "793931031738",
  appId: "1:793931031738:web:98f97fde5ccbd033528e83"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

//Inicialize Cloude Firestor and get a reference to the service
export const db = getFirestore(app);