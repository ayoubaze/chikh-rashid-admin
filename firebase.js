// Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

// Firebase config (تاعك)
const firebaseConfig = {
  apiKey: "AIzaSyCmUaYQKVTkkaYeFQtFSpfrjMTgmfvrl-o",
  authDomain: "chikhrahcid-admin.firebaseapp.com",
  projectId: "chikhrahcid-admin",
  storageBucket: "chikhrahcid-admin.appspot.com",
  messagingSenderId: "120581093729",
  appId: "1:120581093729:web:e2e6aabf039fa35ce56d20"
};

// Init
const app = initializeApp(firebaseConfig);

// Global access
window.auth = getAuth(app);
window.db = getFirestore(app);
window.storage = getStorage(app);
