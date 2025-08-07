import * as React from "react";

// 간단한 테스트 컴포넌트
function TestApp() {
  const [count, setCount] = React.useState(0);
  
  return (
    <div style={{ padding: '20px', textAlign: 'center', fontFamily: 'Arial' }}>
      <h1>이푸니타로 테스트</h1>
      <p>React 상태 테스트: {count}</p>
      <button 
        onClick={() => setCount(count + 1)}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: '#f59e0b',
          color: 'white',
          border: 'none',
          borderRadius: '5px'
        }}
      >
        클릭하기 ({count})
      </button>
      <div style={{ marginTop: '20px', color: '#666' }}>
        <p>React 버전: {React.version || 'Unknown'}</p>
        <p>useState 함수: {typeof React.useState === 'function' ? '정상' : '오류'}</p>
        <p>현재 카운트: {count}</p>
      </div>
    </div>
  );
}

export default TestApp;