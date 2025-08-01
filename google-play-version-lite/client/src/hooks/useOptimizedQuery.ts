import { useQuery, UseQueryOptions, QueryKey } from '@tanstack/react-query';
import { useMemo } from 'react';

// 쿼리 최적화를 위한 커스텀 훅
export function useOptimizedQuery<
  TQueryFnData = unknown,
  TError = unknown,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey
>(
  options: UseQueryOptions<TQueryFnData, TError, TData, TQueryKey>
) {
  // queryKey를 메모이제이션하여 불필요한 리렌더링 방지
  const memoizedQueryKey = useMemo(() => options.queryKey, [JSON.stringify(options.queryKey)]);
  
  return useQuery({
    ...options,
    queryKey: memoizedQueryKey,
    // 스테일 타임을 늘려서 불필요한 요청 방지
    staleTime: options.staleTime ?? 5 * 60 * 1000, // 5분
    // 가비지 컬렉션 시간도 늘림
    gcTime: options.gcTime ?? 10 * 60 * 1000, // 10분
    // 에러 재시도 설정
    retry: options.retry ?? 3,
    retryDelay: options.retryDelay ?? ((attemptIndex: number) => Math.min(1000 * 2 ** attemptIndex, 30000)),
  });
}