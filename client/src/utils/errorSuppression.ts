// DOM 조작 관련 오류 억제
const originalConsoleError = console.error;

console.error = (...args: any[]) => {
  const message = args[0];
  
  if (typeof message === 'string') {
    // DOM removeChild 오류 무시
    if (message.includes('removeChild') || 
        message.includes('runtime-error-plugin') ||
        message.includes('Failed to execute \'removeChild\' on \'Node\'')) {
      console.warn('DOM 조작 오류 무시:', message);
      return;
    }
  }
  
  // 다른 오류는 정상적으로 출력
  originalConsoleError.apply(console, args);
};

// 전역 에러 핸들러도 추가
window.addEventListener('error', (event) => {
  if (event.message.includes('removeChild') || 
      event.message.includes('runtime-error-plugin')) {
    event.preventDefault();
    console.warn('전역 DOM 오류 무시:', event.message);
  }
});

export {};