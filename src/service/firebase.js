import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyBBa6GlA99OXUa250YYtIrBFKJkIjxFLYM",
  authDomain: "mobileauth-eec7a.firebaseapp.com",
  projectId: "mobileauth-eec7a",
  storageBucket: "mobileauth-eec7a.firebasestorage.app",
  messagingSenderId: "863106660626",
  appId: "1:863106660626:web:4376540310395bf290dbcb"
};

const app = initializeApp(firebaseConfig);

export default app;