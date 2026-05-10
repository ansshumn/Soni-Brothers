import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyD6GgUihe6wHsYCp2dK-93r__Boy4pfIKc",
    authDomain: "sonibrothers-ce368.firebaseapp.com",
    projectId: "sonibrothers-ce368",
    storageBucket: "sonibrothers-ce368.firebasestorage.app",
    messagingSenderId: "958372414263",
    appId: "1:958372414263:web:fb121714d88c5a461410b2",
    measurementId: "G-DS91C1CH5Y"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// This line ensures that users are always prompted to select an account,
// allowing multiple users to sign in from the same device.
googleProvider.setCustomParameters({
    prompt: 'select_account'
});
