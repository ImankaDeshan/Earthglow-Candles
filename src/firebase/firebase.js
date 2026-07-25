import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
    apiKey: "AIzaSyCB_wOrc_cww13sQm5NP1dFs-L2ffRvuqc",
    authDomain: "earthglow-candles.firebaseapp.com",
    projectId: "earthglow-candles",
    storageBucket: "earthglow-candles.firebasestorage.app",
    messagingSenderId: "509438157183",
    appId: "1:509438157183:web:9dbf0e39f1350da0267a4a",
    measurementId: "G-FWRGLZ66Q7"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Firestore Database
export const db = getFirestore(app);


// Firebase Storage
export const storage = getStorage(app);


export default app;