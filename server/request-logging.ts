import type { RequestHandler, ErrorRequestHandler } from "express";

const methods = new Set(["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"]);

// Only code-defined route templates are logged, never raw URLs or path values.
export function diagnosticPath(route: unknown): string {
  if (typeof route !== "string" || !route.startsWith("/") ||
      route.includes("?") || route.includes("#") || route.length > 160) return "[unmatched]";
  return route.replace(/:[A-Za-z0-9_]+/g, ":redacted");
}

export function requestLogging(write: (line: string) => void): RequestHandler {
  return (req, res, next) => {
    const start = Date.now();
    res.on("finish", () => {
      if (!req.path.startsWith("/api")) return;
      const method = methods.has(req.method) ? req.method : "OTHER";
      write(`${method} ${diagnosticPath(req.route?.path)} ${res.statusCode} in ${Math.max(0, Date.now() - start)}ms`);
    });
    next();
  };
}

// Do not rethrow the original error: Node would print its message/stack/body.
// Preserve the existing HTTP status and response; only log output changes.
export function requestErrorLogging(write: (line: string) => void): ErrorRequestHandler {
  return (err, req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    write(`${methods.has(req.method) ? req.method : "OTHER"} ${diagnosticPath(req.route?.path)} error`);
    if (!res.headersSent) res.status(status).json({ message: err.message || "Internal Server Error" });
    else res.end();
  };
}
