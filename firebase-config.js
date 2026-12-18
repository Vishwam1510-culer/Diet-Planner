// ======================================================
// FIREBASE CONFIGURATION
// ======================================================

import { initializeApp }
from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import { getAuth }
from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";


// ======================================================
// YOUR FIREBASE PROJECT CONFIG
// ======================================================

const firebaseConfig = {

    apiKey:
        "AIzaSyCrFosDopp9idzDeTpBFjVYM7_Yvwr6Wt4",

    authDomain:
        "diet-planner-8f9ef.firebaseapp.com",

    projectId:
        "diet-planner-8f9ef",

    storageBucket:
        "diet-planner-8f9ef.firebasestorage.app",

    messagingSenderId:
        "515700840460",

    appId:
        "1:515700840460:web:7290884d80648ec5da7629",

    measurementId:
        "G-42BTTWNEPW"
};


// ======================================================
// INITIALIZE FIREBASE
// ======================================================

const app =
    initializeApp(firebaseConfig);


// ======================================================
// FIREBASE AUTHENTICATION
// ======================================================

export const auth =
    getAuth(app);


// ======================================================
// FIRESTORE DATABASE
// ======================================================

export const db =
    getFirestore(app);