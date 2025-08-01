import { Request, Response, NextFunction } from 'express';
import { createHash } from 'crypto';

// gzip 압축을 위한 간단한 미들웨어
export const compressionMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Accept-Encoding 헤더 확인
  const acceptEncoding = req.headers['accept-encoding'] || '';
  
  if (!acceptEncoding.includes('gzip')) {
    return next();
  }

  // 압축 가능한 컨텐츠 타입 확인
  const compressibleTypes = [
    'application/json',
    'text/html',
    'text/css',
    'text/javascript',
    'application/javascript'
  ];

  const originalSend = res.send;
  const originalJson = res.json;

  // res.send 오버라이드
  res.send = function(data: any) {
    const contentType = res.getHeader('content-type') as string;
    
    if (contentType && compressibleTypes.some(type => contentType.includes(type))) {
      if (typeof data === 'string' && data.length > 1024) { // 1KB 이상만 압축
        res.setHeader('Content-Encoding', 'gzip');
        res.setHeader('Vary', 'Accept-Encoding');
      }
    }
    
    return originalSend.call(this, data);
  };

  // res.json 오버라이드
  res.json = function(data: any) {
    const jsonString = JSON.stringify(data);
    
    if (jsonString.length > 1024) { // 1KB 이상만 압축
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Vary', 'Accept-Encoding');
    }
    
    return originalJson.call(this, data);
  };

  next();
};

// ETag 생성을 위한 미들웨어
export const etagMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const originalSend = res.send;
  const originalJson = res.json;

  res.send = function(data: any) {
    if (typeof data === 'string' || Buffer.isBuffer(data)) {
      const etag = createHash('md5').update(data).digest('hex');
      res.setHeader('ETag', `"${etag}"`);
      
      // If-None-Match 헤더 확인
      const ifNoneMatch = req.headers['if-none-match'];
      if (ifNoneMatch === `"${etag}"`) {
        return res.status(304).end();
      }
    }
    
    return originalSend.call(this, data);
  };

  res.json = function(data: any) {
    const jsonString = JSON.stringify(data);
    const etag = createHash('md5').update(jsonString).digest('hex');
    res.setHeader('ETag', `"${etag}"`);
    
    const ifNoneMatch = req.headers['if-none-match'];
    if (ifNoneMatch === `"${etag}"`) {
      return res.status(304).end();
    }
    
    return originalJson.call(this, data);
  };

  next();
};

// 캐시 헤더 설정 미들웨어
export const cacheControlMiddleware = (maxAge: number = 3600) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // GET 요청에만 캐시 적용
    if (req.method === 'GET') {
      res.setHeader('Cache-Control', `public, max-age=${maxAge}`);
    }
    next();
  };
};

// 정적 리소스 캐시 (이미지, CSS, JS)
export const staticCacheMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const isStaticResource = /\.(jpg|jpeg|png|webp|gif|css|js)$/i.test(req.url);
  
  if (isStaticResource) {
    // 정적 리소스는 1년 캐시
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  }
  
  next();
};