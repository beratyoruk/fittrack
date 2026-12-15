import {
    initializeApp,
    getApp,
    getApps,
} from 'firebase/app';

import {
    initializeAuth,
    getAuth,
    getReactNativePersistence,
} from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';

import AsyncStorage from
    '@react-native-async-storage/async-storage';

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

let auth;

try {
    auth = initializeAuth(app, {
        persistence:
            getReactNativePersistence(AsyncStorage),
    });
} catch (error) {
    if (error.code === 'auth/already-initialized') {
        auth = getAuth(app);
    } else {
        throw error;
    }
}

const db = getFirestore(app);

export { auth, db };
