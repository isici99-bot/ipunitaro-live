import * as React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// React.StrictMode를 제거하여 RefreshRuntime 오류 방지
createRoot(document.getElementById("root")!).render(<App />);
