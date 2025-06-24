import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
  onLoad?: () => void;
  onError?: () => void;
  priority?: boolean;
}

// Image cache to store loaded images
const imageCache = new Map<string, boolean>();

// Convert image to WebP format if supported
function getOptimizedImageUrl(src: string): string {
  // Check if browser supports WebP
  const supportsWebP = (() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
  })();

  // If already WebP or browser doesn't support WebP, return original
  if (src.includes('.webp') || !supportsWebP) {
    return src;
  }

  // For development, we'll use the original WebP images
  // In production, you might want to implement server-side WebP conversion
  return src;
}

// Preload image function
function preloadImage(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (imageCache.has(src)) {
      resolve();
      return;
    }

    const img = new Image();
    img.onload = () => {
      imageCache.set(src, true);
      resolve();
    };
    img.onerror = reject;
    img.src = src;
  });
}

export default function LazyImage({
  src,
  alt,
  className = '',
  placeholder,
  onLoad,
  onError,
  priority = false
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const optimizedSrc = getOptimizedImageUrl(src);

  // Set up intersection observer for lazy loading
  useEffect(() => {
    if (priority) {
      setIsInView(true);
      return;
    }

    if (!imgRef.current) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observerRef.current?.disconnect();
        }
      },
      {
        rootMargin: '50px' // Start loading 50px before image comes into view
      }
    );

    observerRef.current.observe(imgRef.current);

    return () => {
      observerRef.current?.disconnect();
    };
  }, [priority]);

  // Preload image when in view
  useEffect(() => {
    if (!isInView) return;

    // Check cache first
    if (imageCache.has(optimizedSrc)) {
      setIsLoaded(true);
      onLoad?.();
      return;
    }

    preloadImage(optimizedSrc)
      .then(() => {
        setIsLoaded(true);
        onLoad?.();
      })
      .catch(() => {
        setHasError(true);
        onError?.();
      });
  }, [isInView, optimizedSrc, onLoad, onError]);

  return (
    <div className="relative overflow-hidden">
      {/* Placeholder */}
      {!isLoaded && !hasError && (
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br from-purple-800/50 to-indigo-900/50 flex items-center justify-center ${className}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {placeholder ? (
            <img src={placeholder} alt="" className="w-full h-full object-cover opacity-50" />
          ) : (
            <div className="animate-pulse bg-purple-600/30 w-full h-full flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        </motion.div>
      )}

      {/* Error state */}
      {hasError && (
        <div className={`bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center ${className}`}>
          <div className="text-gray-400 text-center p-4">
            <div className="text-2xl mb-2">🃏</div>
            <div className="text-sm">이미지를 불러올 수 없습니다</div>
          </div>
        </div>
      )}

      {/* Actual image */}
      <motion.img
        ref={imgRef}
        src={isInView ? optimizedSrc : undefined}
        alt={alt}
        className={`${className} ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}
        loading={priority ? 'eager' : 'lazy'}
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        onLoad={() => {
          setIsLoaded(true);
          onLoad?.();
        }}
        onError={() => {
          setHasError(true);
          onError?.();
        }}
        style={{
          display: isLoaded ? 'block' : 'none'
        }}
      />
    </div>
  );
}

// Utility function to preload critical images
export function preloadCriticalImages(imageSrcs: string[]): Promise<void[]> {
  return Promise.all(imageSrcs.map(src => preloadImage(getOptimizedImageUrl(src))));
}

// Hook for managing image cache
export function useImageCache() {
  const clearCache = () => {
    imageCache.clear();
  };

  const getCacheSize = () => {
    return imageCache.size;
  };

  const isCached = (src: string) => {
    return imageCache.has(src);
  };

  return {
    clearCache,
    getCacheSize,
    isCached
  };
}