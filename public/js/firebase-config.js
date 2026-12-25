import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAQ7IdoQsl9ZHmQoMbX0nDzK3jq0B5gSjI",
  authDomain: "delivery-app-8ab0f.firebaseapp.com",
  projectId: "delivery-app-8ab0f",
  storageBucket: "delivery-app-8ab0f.firebasestorage.app",
  messagingSenderId: "626784596933",
  appId: "1:626784596933:web:0677ffe8dd35e6ebd591ac"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);