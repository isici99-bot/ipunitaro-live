import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
}

export function useAuth() {
  const [isLoading, setIsLoading] = useState(true);
  
  const { data: user, error } = useQuery({
    queryKey: ['/api/user'],
    retry: false,
    staleTime: 30000, // 30초
  });

  useEffect(() => {
    setIsLoading(false);
  }, [user, error]);

  const isAuthenticated = !!user && !error;
  
  console.log('Auth state:', { 
    isAuthenticated, 
    isLoading, 
    user: (user as User)?.email || 'no user' 
  });

  return {
    user: user || null,
    isLoading,
    isAuthenticated,
  };
}