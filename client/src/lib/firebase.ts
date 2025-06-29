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
  appId: firebaseConfig.appId ? "존재함" : "누락",
  authDomain: firebaseConfig.authDomain
});

if (!firebaseConfig.apiKey || !firebaseConfig.projectId || !firebaseConfig.appId) {
  console.error("Firebase 설정이 누락되었습니다:", firebaseConfig);
}

// 현재 도메인 확인
console.log("현재 도메인:", window.location.hostname);
console.log("현재 전체 URL:", window.location.href);

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Google Provider 설정을 더 명시적으로 구성
googleProvider.addScope('email');
googleProvider.addScope('profile');
googleProvider.setCustomParameters({
  'prompt': 'select_account'
});

// 모바일에서 더 안정적인 리다이렉트 기반 로그인
export const signInWithGoogle = async () => {
  try {
    console.log('Google 로그인 시도...');
    
    // 항상 리다이렉트 방식 사용 (DOM 조작 이슈 방지)
    console.log('리다이렉트 로그인 사용 (안정성을 위해)');
    
    // 현재 URL을 저장해서 로그인 후 돌아올 위치 기억
    sessionStorage.setItem('loginRedirectUrl', window.location.pathname);
    
    await signInWithRedirect(auth, googleProvider);
    return null; // 리다이렉트이므로 결과는 getRedirectResult로 확인
    
  } catch (error: any) {
    console.error('Google 로그인 실패:', error);
    
    // 일반적인 오류 처리
    let errorMessage = '로그인 중 오류가 발생했습니다.';
    
    switch (error.code) {
      case 'auth/popup-closed-by-user':
        errorMessage = '사용자가 로그인을 취소했습니다.';
        break;
      case 'auth/popup-blocked':
        errorMessage = '팝업이 차단되었습니다. 팝업을 허용해주세요.';
        break;
      case 'auth/network-request-failed':
        errorMessage = '네트워크 연결을 확인해주세요.';
        break;
      case 'auth/too-many-requests':
        errorMessage = '너무 많은 요청입니다. 잠시 후 다시 시도해주세요.';
        break;
      default:
        errorMessage = `로그인 오류: ${error.message}`;
    }
    
    console.log(errorMessage);
    throw new Error(errorMessage);
  }
};

// 리다이렉트 결과 확인 (페이지 로드 시 실행)
export const checkRedirectResult = async () => {
  try {
    const result = await getRedirectResult(auth);
    if (result) {
      console.log('리다이렉트 로그인 성공:', result.user.email);
      return result;
    }
    return null;
  } catch (error) {
    console.error('리다이렉트 결과 확인 실패:', error);
    throw error;
  }
};

// 로그아웃
export const signOutUser = () => {
  return signOut(auth);
};