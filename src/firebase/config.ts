import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

// Default fallback configuration for client-side demo if firebase config file isn't generated yet
const defaultConfig = {
  apiKey: "AIzaSyDemoCampusOSKey2026_Unrestricted_Mock",
  authDomain: "campus-os-demo.firebaseapp.com",
  projectId: "campus-os-demo",
  storageBucket: "campus-os-demo.appspot.com",
  messagingSenderId: "10987654321",
  appId: "1:10987654321:web:abcdef1234567890",
};

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;

try {
  // Check if firebase app is already initialized
  if (getApps().length === 0) {
    app = initializeApp(defaultConfig);
  } else {
    app = getApp();
  }
  auth = getAuth(app);
  db = getFirestore(app);
} catch (err) {
  console.warn("Firebase initialization notice:", err);
}

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export { app, auth, db };
