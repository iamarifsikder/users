// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD-st1s5G5_W5k8R72r109lGr3yqvYwXHw",
    authDomain: "user-management-fc38a.firebaseapp.com",
    projectId: "user-management-fc38a",
    storageBucket: "user-management-fc38a.firebasestorage.app",
    messagingSenderId: "834606269181",
    appId: "1:834606269181:web:9cc0efabd43ae8a395b494"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;