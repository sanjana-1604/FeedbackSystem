import { initializeApp } from
"https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getDatabase } from
"https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAaDKk_yehT9dpgY2O2bTjS151z1iduTEA",
  authDomain: "feedbacksystem-478a7.firebaseapp.com",
  databaseURL: "https://feedbacksystem-478a7-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "feedbacksystem-478a7",
  storageBucket: "feedbacksystem-478a7.firebasestorage.app",
  messagingSenderId: "817939962745",
  appId: "1:817939962745:web:b7828ba81af46b525beda8"
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);