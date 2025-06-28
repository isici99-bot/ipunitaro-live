import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "ipuni-isici-tarot.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: "ipuni-isici-tarot.firebasestorage.app",
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Firebase 설정 확인
if (!firebaseConfig.apiKey || !firebaseConfig.projectId || !firebaseConfig.appId) {
  console.error("Firebase 설정이 누락되었습니다:", firebaseConfig);
}

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Google 로그인
export const signInWithGoogle = () => {
  return signInWithPopup(auth, googleProvider);
};

// 로그아웃
export const signOutUser = () => {
  return signOut(auth);
};