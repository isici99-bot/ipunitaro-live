import * as React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// 안정적인 React 렌더링
const root = createRoot(document.getElementById("root")!);
root.render(<App />);
