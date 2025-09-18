// Firebase Configuration for 5 TR Moviez
// Replace these with your own Firebase project credentials

const firebaseConfig = {
    apiKey: "your-api-key-here",
    authDomain: "your-project-id.firebaseapp.com",
    databaseURL: "https://your-project-id-default-rtdb.firebaseio.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "your-sender-id",
    appId: "your-app-id"
};

// Initialize Firebase
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getDatabase, ref, set, get, push, remove } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Export database functions
window.firebaseDatabase = {
    database,
    ref,
    set,
    get,
    push,
    remove
};

// Firebase setup instructions:
// 1. Go to https://console.firebase.google.com/
// 2. Create a new project
// 3. Enable Realtime Database
// 4. Copy your config from Project Settings
// 5. Replace the config above with your credentials
