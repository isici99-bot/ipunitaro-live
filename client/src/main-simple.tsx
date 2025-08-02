import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

// 간단한 테스트 컴포넌트
function SimpleApp() {
  const [count, setCount] = React.useState(0);
  
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>이푸니타로 테스트</h1>
      <p>카운트: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        클릭
      </button>
    </div>
  );
}

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(<SimpleApp />);
} else {
  console.error("Root element not found");
}