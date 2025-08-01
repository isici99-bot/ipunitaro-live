import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// PWA 서비스 워커 임시 비활성화 (디버깅용)
// 기존 서비스 워커 해제
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(function(registrations) {
    for(let registration of registrations) {
      registration.unregister();
    }
  });
}

createRoot(document.getElementById("root")!).render(<App />);
