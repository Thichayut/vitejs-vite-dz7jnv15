// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC7_HWiiBl7k0mZ9QSKVnPRtnHsFMa08h8",
  authDomain: "kitchen-stock-48eaf.firebaseapp.com",
  databaseURL: "https://kitchen-stock-48eaf-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "kitchen-stock-48eaf",
  storageBucket: "kitchen-stock-48eaf.firebasestorage.app",
  messagingSenderId: "1004516991879",
  appId: "1:1004516991879:web:60e325c315552b01cc6922",
  measurementId: "G-F5QELFK2H9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);