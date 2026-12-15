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
    apiKey: "KENDI_API_KEY_DEGERINIZ",
    authDomain: "KENDI_AUTH_DOMAIN_DEGERINIZ",
    projectId: "KENDI_PROJECT_ID_DEGERINIZ",
    storageBucket: "KENDI_STORAGE_BUCKET_DEGERINIZ",
    messagingSenderId: "KENDI_SENDER_ID_DEGERINIZ",
    appId: "KENDI_APP_ID_DEGERINIZ",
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
