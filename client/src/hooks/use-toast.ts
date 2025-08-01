// client/src/hooks/use-toast.ts

import React, { useReducer, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { ToastActionElement, ToastProps } from '@/components/ui/toast'

/** 한 번에 보이는 최대 토스트 개수 */
const TOAST_LIMIT = 1
/** 자동 닫힘 기본 지연(ms) */
const TOAST_REMOVE_DELAY = 1000000
/** 닫힘 → 완전 제거 사이 버퍼 지연(ms) */
const REMOVE_DELAY_BUFFER = 300

/** UI 컴포넌트에 넘겨줄 토스트 타입 */
type ToasterToast = ToastProps & {
  id: string
  title?: ReactNode
  description?: ReactNode
  action?: ToastActionElement
  open?: boolean
}

/** 액션 타입 상수 */
const actionTypes = {
  ADD_TOAST: 'ADD_TOAST',
  UPDATE_TOAST: 'UPDATE_TOAST',
  DISMISS_TOAST: 'DISMISS_TOAST',
  REMOVE_TOAST: 'REMOVE_TOAST',
} as const

type ToastAction =
  | { type: typeof actionTypes.ADD_TOAST; toast: ToasterToast }
  | { type: typeof actionTypes.UPDATE_TOAST; toast: ToasterToast }
  | { type: typeof actionTypes.DISMISS_TOAST; id: string }
  | { type: typeof actionTypes.REMOVE_TOAST; id: string }

/** 간단한 ID 생성기 */
let count = 0
function genId(): string {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return String(count)
}

/** 리듀서: ADD, UPDATE, DISMISS, REMOVE 처리 */
function toastReducer(state: ToasterToast[], action: ToastAction): ToasterToast[] {
  switch (action.type) {
    case actionTypes.ADD_TOAST: {
      const next = state.length >= TOAST_LIMIT ? state.slice(1) : state
      return [...next, action.toast]
    }
    case actionTypes.UPDATE_TOAST:
      return state.map(t => (t.id === action.toast.id ? { ...t, ...action.toast } : t))
    case actionTypes.DISMISS_TOAST:
      return state.map(t => (t.id === action.id ? { ...t, open: false } : t))
    case actionTypes.REMOVE_TOAST:
      return state.filter(t => t.id !== action.id)
    default:
      return state
  }
}

/**
 * useToast 훅
 */
export function useToast() {
  // 임시로 비활성화 - React Hook 에러 방지
  return {
    toasts: [],
    toast: (options: any) => console.log('Toast disabled:', options),
    update: (toast: any) => {},
    dismiss: (id: string) => {}
  };
  
  // const [toasts, dispatch] = useReducer(toastReducer, [], () => [])

  /** 새 토스트 추가 */
  const toast = useCallback((props: ToastProps) => {
    const id = genId()
    dispatch({ type: actionTypes.ADD_TOAST, toast: { id, open: true, ...props } })

    // 자동 닫기
    setTimeout(
      () => dispatch({ type: actionTypes.DISMISS_TOAST, id }),
      props.duration ?? TOAST_REMOVE_DELAY,
    )
    // 버퍼 후 완전 제거
    setTimeout(
      () => dispatch({ type: actionTypes.REMOVE_TOAST, id }),
      (props.duration ?? TOAST_REMOVE_DELAY) + REMOVE_DELAY_BUFFER,
    )
  }, [])

  /** 토스트 업데이트 */
  const update = useCallback((toast: ToasterToast) => {
    dispatch({ type: actionTypes.UPDATE_TOAST, toast })
  }, [])

  /** 토스트 닫기 */
  const dismiss = useCallback((id: string) => {
    dispatch({ type: actionTypes.DISMISS_TOAST, id })
  }, [])

  return { toasts, toast, update, dismiss }
}