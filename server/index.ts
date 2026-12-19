import express from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { canonicalDomainRedirect } from "./canonical-domain";
import { requestLogging, requestErrorLogging } from "./request-logging";
import { registerLocaleHtml } from "./locale-html";
import { responseCompression } from "./compression";

const app = express();
app.use(canonicalDomainRedirect);
app.use(responseCompression());
app.use(requestLogging(log));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

(async () => {
  const server = await registerRoutes(app);

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    // 캐시 헤더 설정 미들웨어
    app.use((req, res, next) => {
      const path = req.path;
      
      // HTML 파일: 항상 최신 버전 확인
      if (path.endsWith('.html') || path === '/') {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
      }
      // JS, CSS 파일 (해시 포함): 장기 캐시
      else if (path.match(/\.(js|css)$/)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
      // 이미지, 폰트: 중기 캐시
      else if (path.match(/\.(jpg|jpeg|png|gif|webp|svg|woff|woff2|ttf|eot)$/)) {
        res.setHeader('Cache-Control', 'public, max-age=2592000');
      }
      
      next();
    });
    
    // 언어별 주소(/en, /ja, /zh)는 서버에서 언어·canonical·hreflang이 들어간
    // HTML로 응답합니다. 정적 파일(카드 페이지 등)이 있으면 그쪽이 우선입니다.
    registerLocaleHtml(app);

    serveStatic(app);
  }

  app.use(requestErrorLogging(log));

  // ALWAYS serve the app on port 5000
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = 5000;
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
  });
})().catch(() => {
  log("server startup failed");
  process.exitCode = 1;
});
