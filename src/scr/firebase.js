import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAg3GEecr1gNAwKCANppkv7jH-DizsgnCA",
  authDomain: "my-app-4da75.firebaseapp.com",
  projectId: "my-app-4da75",
  storageBucket: "my-app-4da75.firebasestorage.app",
  messagingSenderId: "936448203800",
  appId: "1:936448203800:web:6be3045061998f8c7a776d",
  measurementId: "G-YHDQWK2NKN"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);