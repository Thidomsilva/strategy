// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, enableIndexedDbPersistence } from "firebase/firestore";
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

// Enable offline persistence
enableIndexedDbPersistence(db)
  .catch((err) => {
    if (err.code == 'failed-precondition') {
      // Multiple tabs open, persistence can only be enabled
      // in one tab at a a time.
      // ...
      console.error("Firestore persistence failed: more than one tab open.");
    } else if (err.code == 'unimplemented') {
      // The current browser does not support all of the
      // features required to enable persistence
      // ...
       console.error("Firestore persistence is not supported in this browser.");
    }
  });


export { app, db, auth };
