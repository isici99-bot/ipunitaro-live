import type { RequestHandler } from "express";
import zlib from "node:zlib";

// Compress text responses with Node's built-in zlib (no extra dependency).
// Binary images/fonts are already compressed and pass through untouched.
const COMPRESSIBLE = /^(?:text\/(?:html|css|plain|javascript|xml)|application\/(?:javascript|json|manifest\+json|xml|xhtml\+xml)|image\/svg\+xml)(?:\s*;|$)/i;
const MIN_BYTES = 1024;

export function responseCompression(): RequestHandler {
  return (req, res, next) => {
    if (req.method !== "GET") return next();
    const accept = String(req.headers["accept-encoding"] || "").toLowerCase();
    const encoding: "br" | "gzip" | null = accept.includes("br") ? "br" : accept.includes("gzip") ? "gzip" : null;
    if (!encoding) return next();

    const originalWrite = res.write.bind(res) as (...args: any[]) => any;
    const originalEnd = res.end.bind(res) as (...args: any[]) => any;
    const chunks: Buffer[] = [];
    let decided = false;
    let passthrough = false;

    const decide = () => {
      if (decided) return;
      decided = true;
      if (res.statusCode < 200 || res.statusCode === 204 || res.statusCode === 304) { passthrough = true; return; }
      const contentType = String(res.getHeader("content-type") || "");
      if (!COMPRESSIBLE.test(contentType)) { passthrough = true; return; }
      if (res.getHeader("content-encoding") || res.getHeader("content-range")) { passthrough = true; return; }
      if (String(res.getHeader("cache-control") || "").toLowerCase().includes("no-transform")) { passthrough = true; return; }
      const length = Number(res.getHeader("content-length") || 0);
      if (Number.isFinite(length) && length > 0 && length < MIN_BYTES) { passthrough = true; return; }
    };

    const toBuffer = (chunk: any, enc?: any) => {
      if (Buffer.isBuffer(chunk)) return chunk;
      const encName: BufferEncoding = typeof enc === "string" && Buffer.isEncoding(enc) ? enc : "utf8";
      return Buffer.from(chunk, encName);
    };

    (res as any).write = function (chunk: any, encodingOrCb?: any, cb?: any) {
      if (!decided) decide();
      if (passthrough) return originalWrite(chunk, encodingOrCb, cb);
      if (chunk != null && typeof chunk !== "function") {
        chunks.push(toBuffer(chunk, typeof encodingOrCb === "string" ? encodingOrCb : undefined));
      }
      if (typeof encodingOrCb === "function") encodingOrCb();
      else if (typeof cb === "function") cb();
      return true;
    };

    (res as any).end = function (chunk?: any, encodingOrCb?: any, cb?: any) {
      if (typeof chunk === "function") { cb = chunk; chunk = undefined; encodingOrCb = undefined; }
      else if (typeof encodingOrCb === "function") { cb = encodingOrCb; encodingOrCb = undefined; }
      if (!decided) decide();
      if (passthrough) return originalEnd(chunk, encodingOrCb, cb);
      if (chunk != null && typeof chunk !== "function") {
        chunks.push(toBuffer(chunk, typeof encodingOrCb === "string" ? encodingOrCb : undefined));
      }
      const body = Buffer.concat(chunks);
      if (body.length < MIN_BYTES) {
        res.setHeader("Content-Length", String(body.length));
        return originalEnd(body, cb);
      }
      const compressed = encoding === "br"
        ? zlib.brotliCompressSync(body, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } })
        : zlib.gzipSync(body, { level: 6 });
      const vary = String(res.getHeader("Vary") || "");
      res.setHeader("Content-Encoding", encoding);
      res.setHeader("Content-Length", String(compressed.length));
      res.setHeader("Vary", vary ? (/accept-encoding/i.test(vary) ? vary : `${vary}, Accept-Encoding`) : "Accept-Encoding");
      return originalEnd(compressed, cb);
    };

    next();
  };
}
