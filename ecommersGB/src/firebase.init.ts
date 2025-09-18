// Firebase core & modular SDK
import { initializeApp, getApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, type Auth, browserLocalPersistence, setPersistence } from 'firebase/auth';
import { getDatabase, type Database } from 'firebase/database';
import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyAWCyrgiNmbvJV8FPtbHwHK6dZxoSH8W9k",
  authDomain: "fir-algoritmos.firebaseapp.com",
  databaseURL: "https://fir-algoritmos-default-rtdb.firebaseio.com",
  projectId: "fir-algoritmos",
  storageBucket: "fir-algoritmos.firebasestorage.app",
  messagingSenderId: "27631503360",
  appId: "1:27631503360:web:c748ae0afe9d44be2ff0e5",
  measurementId: "G-K9R71Q6EJ7"
};

// Para evitar el error "No Firebase App..." en SSR o recargas:
function getOrInitApp(): FirebaseApp {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

// Expuestos para importar donde los necesites
export const firebaseApp: FirebaseApp = getOrInitApp();
export const auth: Auth = getAuth(firebaseApp);
export const db: Database = getDatabase(firebaseApp);

// Persistencia del Auth en el navegador (no afecta SSR)
if (typeof window !== 'undefined') {
  setPersistence(auth, browserLocalPersistence).catch(() => { /* noop */ });
}

// Analytics: solo si el entorno del navegador lo soporta
export const analyticsPromise: Promise<Analytics | null> =
  typeof window === 'undefined'
    ? Promise.resolve(null)
    : isSupported().then(s => (s ? getAnalytics(firebaseApp) : null));
