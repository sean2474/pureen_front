import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCiduL0GsZiLRKK9DIMttwX93f0NYqTX0o",
  authDomain: "drpureen.firebaseapp.com",
  projectId: "drpureen",
  storageBucket: "drpureen.firebasestorage.app",
  messagingSenderId: "1076494255775",
  appId: "1:1076494255775:web:dd2c7e72493f1a81e804aa",
  measurementId: "G-ZF6BJ2KHZW"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export { app, auth };