// Web sürümü: tarayıcıda oturum, Firebase'in kendi tarayıcı
// depolamasıyla korunur (getReactNativePersistence yalnızca mobilde).
import {
    initializeApp,
    getApp,
    getApps,
} from 'firebase/app';

import { getAuth } from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyBuGX6QvaDVRRPxE8HXI8Jxa8i_9bDZTVw",
    authDomain: "fittrack-1e977.firebaseapp.com",
    projectId: "fittrack-1e977",
    storageBucket: "fittrack-1e977.firebasestorage.app",
    messagingSenderId: "1034147592650",
    appId: "1:1034147592650:web:90c1784b155b4411ad7733",
};

const app = getApps().length
    ? getApp()
    : initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

export { auth, db };
