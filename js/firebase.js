
// FIXORA Firebase Configuration

const firebaseConfig = {
  apiKey: "AIzaSyCDelq6LjA2qwqKCAvKIEJdMLWCE3DDfFU",
  authDomain: "fixora-eb701.firebaseapp.com",
  projectId: "fixora-eb701",
  storageBucket: "fixora-eb701.firebasestorage.app",
  messagingSenderId: "1002379621781",
  appId: "1:1002379621781:web:d626093be8a3642822329c",
  measurementId: "G-LGM55TRHP2"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firebase Authentication
const auth = firebase.auth();

// Firestore Database
const db = firebase.firestore();

console.log("FIXORA Firebase Connected Successfully!");

