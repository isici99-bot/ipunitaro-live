import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth, checkRedirectResult } from "@/lib/firebase";
import { useLocation } from "wouter";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [, navigate] = useLocation();

  useEffect(() => {
    // 리다이렉트 결과 확인 (페이지 로드 시)
    const checkForRedirectResult = async () => {
      try {
        const result = await checkRedirectResult();
        if (result && result.user) {
          console.log('리다이렉트 로그인 성공:', result.user.email);
          
          // 저장된 리다이렉트 URL 확인
          const savedUrl = sessionStorage.getItem('loginRedirectUrl');
          sessionStorage.removeItem('loginRedirectUrl');
          
          // 홈페이지로 이동
          navigate('/home');
        }
      } catch (error) {
        console.error('리다이렉트 결과 확인 오류:', error);
      }
    };

    checkForRedirectResult();

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log('Auth state changed:', user ? `사용자 로그인: ${user.email}` : '사용자 로그아웃');
      setUser(user);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
  };
}