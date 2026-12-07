import {
    initializeApp,
} from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js';

import {
    getAuth,
} from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js';

const firebaseConfig = {
    apiKey: "AIzaSyA-aZstbw_uaUmH_7zHH4N1VA_dO1feeII",
    authDomain: "proj-final-maintenance-system.firebaseapp.com",
    projectId: "proj-final-maintenance-system",
    storageBucket: "proj-final-maintenance-system.firebasestorage.app",
    messagingSenderId: "418949878219",
    appId: "1:418949878219:web:50322712b01b6b1c21e64e",
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

export const auth = getAuth(firebaseApp);