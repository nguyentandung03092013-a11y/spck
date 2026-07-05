// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC19rU3dAPBEGFI6uNtusj1yfkez7GM3O0",
  authDomain: "studyos-9199b.firebaseapp.com",
  projectId: "studyos-9199b",
  storageBucket: "studyos-9199b.firebasestorage.app",
  messagingSenderId: "766338787624",
  appId: "1:766338787624:web:8490b7d4e04585b298081d",
  measurementId: "G-60ZDYZS09X"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
console.log(firebase.app().name);

// window.db = firebase.firestore();