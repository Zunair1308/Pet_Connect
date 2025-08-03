// lib/firebase.ts
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth'; // ✅ Add this line
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyCWY_XwKxCLb_CYpu5Q2h6ej2W_6wtGRQU",
  authDomain: "petconnect-257dc.firebaseapp.com",
  databaseURL: "https://petconnect-257dc-default-rtdb.firebaseio.com",
  projectId: "petconnect-257dc",
  storageBucket: "petconnect-257dc.appspot.com",
  messagingSenderId: "730382040892",
  appId: "YOUR_APP_ID", 
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const db = getDatabase(app);
export const auth = getAuth(app); // ✅ Add this line to export `auth`
