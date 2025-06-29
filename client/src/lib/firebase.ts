import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "ipuni-isici-tarot.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: "ipuni-isici-tarot.firebasestorage.app",
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Firebase 설정 확인
console.log("Firebase 설정:", {
  apiKey: firebaseConfig.apiKey ? "존재함" : "누락",
  projectId: firebaseConfig.projectId,
  appId: firebaseConfig.appId ? "존재함" : "누락"
});

if (!firebaseConfig.apiKey || !firebaseConfig.projectId || !firebaseConfig.appId) {
  console.error("Firebase 설정이 누락되었습니다:", firebaseConfig);
}

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Google 로그인 (모바일 호환성을 위해 리다이렉트 방식 사용)
export const signInWithGoogle = () => {
  console.log("Google 로그인 시도 중...");
  try {
    // 모바일에서는 리다이렉트 방식이 더 안정적
    if (window.innerWidth <= 768) {
      console.log("모바일 환경 - 리다이렉트 방식 사용");
      return signInWithRedirect(auth, googleProvider);
    } else {
      console.log("데스크톱 환경 - 팝업 방식 사용");
      return signInWithPopup(auth, googleProvider);
    }
  } catch (error) {
    console.error("Google 로그인 오류:", error);
    throw error;
  }
};

// 리다이렉트 결과 처리
export const handleRedirectResult = () => {
  return getRedirectResult(auth);
};

// 로그아웃
export const signOutUser = () => {
  return signOut(auth);
};