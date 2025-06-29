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

// Google 로그인
export const signInWithGoogle = async () => {
  try {
    console.log('Google 로그인 시도...');
    const result = await signInWithPopup(auth, googleProvider);
    console.log('Google 로그인 성공:', result.user.email);
    return result;
  } catch (error: any) {
    console.error('Google 로그인 실패:', error);
    
    // 사용자가 팝업을 닫았거나 취소한 경우
    if (error.code === 'auth/popup-closed-by-user') {
      console.log('사용자가 로그인을 취소했습니다.');
    }
    // 팝업이 차단된 경우
    else if (error.code === 'auth/popup-blocked') {
      console.log('팝업이 차단되었습니다. 팝업을 허용해주세요.');
    }
    // 기타 오류
    else {
      console.log('로그인 중 오류가 발생했습니다:', error.message);
    }
    
    throw error;
  }
};

// 로그아웃
export const signOutUser = () => {
  return signOut(auth);
};