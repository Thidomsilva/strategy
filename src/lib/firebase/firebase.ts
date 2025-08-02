
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "strategy-bsc",
  "appId": "1:220492409610:web:a14061f11dc0f3f65868f3",
  "storageBucket": "strategy-bsc.firebasestorage.app",
  "apiKey": "AIzaSyBAoyaJby8grGcUUdMnpf2hUAo-ObC5F5g",
  "authDomain": "strategy-bsc.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "220492409610"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
