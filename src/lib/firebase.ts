import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCCx4aPF3CzUC2AG45gDJPKUmYpt2WKVz0",
  authDomain: "luminia-boutique.firebaseapp.com",
  projectId: "luminia-boutique",
  storageBucket: "luminia-boutique.firebasestorage.app",
  messagingSenderId: "820910271474",
  appId: "1:820910271474:web:017388a1e8f2d98488596b"
};

// Initialize Firebase only once
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
