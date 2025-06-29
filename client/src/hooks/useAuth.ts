import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth, checkRedirectResult } from "@/lib/firebase";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 리다이렉트 결과 확인 (페이지 로드 시)
    const checkForRedirectResult = async () => {
      try {
        await checkRedirectResult();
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
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
  };
}