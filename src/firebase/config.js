// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCG3L2k2nfceEjt36s2fuzECnumfvEadhU",
  authDomain: "mi-ecommerce-react-6e847.firebaseapp.com",
  projectId: "mi-ecommerce-react-6e847",
  storageBucket: "mi-ecommerce-react-6e847.firebasestorage.app",
  messagingSenderId: "206359107721",
  appId: "1:206359107721:web:b479d3bd2b1553e7554e58"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
export const auth = getAuth(app)
