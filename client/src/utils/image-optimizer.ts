// Image optimization utilities for WebP conversion and caching

export interface ImageOptimizationConfig {
  quality: number;
  format: 'webp' | 'jpeg' | 'png';
  maxWidth?: number;
  maxHeight?: number;
}

// Default configuration for different use cases
export const IMAGE_CONFIGS = {
  tarotCard: {
    quality: 85,
    format: 'webp' as const,
    maxWidth: 400,
    maxHeight: 600
  },
  thumbnail: {
    quality: 75,
    format: 'webp' as const,
    maxWidth: 200,
    maxHeight: 300
  },
  gallery: {
    quality: 90,
    format: 'webp' as const,
    maxWidth: 600,
    maxHeight: 900
  }
} as const;

// Browser WebP support detection
let webpSupported: boolean | null = null;

export function checkWebPSupport(): Promise<boolean> {
  if (webpSupported !== null) {
    return Promise.resolve(webpSupported);
  }

  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      webpSupported = false;
      resolve(false);
      return;
    }

    canvas.toBlob((blob) => {
      webpSupported = blob !== null;
      resolve(webpSupported);
    }, 'image/webp');
  });
}

// Convert image to WebP if supported
export async function getOptimizedImageUrl(
  originalUrl: string, 
  config: ImageOptimizationConfig = IMAGE_CONFIGS.tarotCard
): Promise<string> {
  // If already WebP, return as is
  if (originalUrl.includes('.webp')) {
    return originalUrl;
  }

  const supportsWebP = await checkWebPSupport();
  
  // If WebP not supported, return original
  if (!supportsWebP) {
    return originalUrl;
  }

  // In a real application, you would send this to a server endpoint
  // For now, we return the original since our images are already WebP
  return originalUrl;
}

// Image cache management
class ImageCacheManager {
  private cache = new Map<string, string>();
  private loadingPromises = new Map<string, Promise<string>>();
  private maxCacheSize = 100; // Maximum number of cached images

  async getImage(url: string, config?: ImageOptimizationConfig): Promise<string> {
    // Check if already cached
    if (this.cache.has(url)) {
      return this.cache.get(url)!;
    }

    // Check if already loading
    if (this.loadingPromises.has(url)) {
      return this.loadingPromises.get(url)!;
    }

    // Start loading
    const loadingPromise = this.loadImage(url, config);
    this.loadingPromises.set(url, loadingPromise);

    try {
      const optimizedUrl = await loadingPromise;
      this.setCache(url, optimizedUrl);
      return optimizedUrl;
    } finally {
      this.loadingPromises.delete(url);
    }
  }

  private async loadImage(url: string, config?: ImageOptimizationConfig): Promise<string> {
    try {
      const optimizedUrl = await getOptimizedImageUrl(url, config);
      
      // Preload the image to ensure it's ready
      await new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = reject;
        img.src = optimizedUrl;
      });

      return optimizedUrl;
    } catch (error) {
      console.warn('Failed to optimize image:', url, error);
      return url; // Return original URL as fallback
    }
  }

  private setCache(key: string, value: string): void {
    // Remove oldest entries if cache is full
    if (this.cache.size >= this.maxCacheSize) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }

    this.cache.set(key, value);
  }

  clearCache(): void {
    this.cache.clear();
    this.loadingPromises.clear();
  }

  getCacheSize(): number {
    return this.cache.size;
  }

  isCached(url: string): boolean {
    return this.cache.has(url);
  }

  // Preload images for better performance
  async preloadImages(urls: string[], config?: ImageOptimizationConfig): Promise<void> {
    const loadPromises = urls.map(url => this.getImage(url, config));
    
    try {
      await Promise.all(loadPromises);
    } catch (error) {
      console.warn('Some images failed to preload:', error);
    }
  }
}

// Global cache instance
export const imageCache = new ImageCacheManager();

// Utility functions for different image types
export const optimizeForTarotCard = (url: string) => 
  imageCache.getImage(url, IMAGE_CONFIGS.tarotCard);

export const optimizeForThumbnail = (url: string) => 
  imageCache.getImage(url, IMAGE_CONFIGS.thumbnail);

export const optimizeForGallery = (url: string) => 
  imageCache.getImage(url, IMAGE_CONFIGS.gallery);

// React hook for image optimization
export function useOptimizedImage(url: string, config?: ImageOptimizationConfig) {
  const [optimizedUrl, setOptimizedUrl] = React.useState<string>(url);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<Error | null>(null);

  React.useEffect(() => {
    let cancelled = false;

    setIsLoading(true);
    setError(null);

    imageCache.getImage(url, config)
      .then(optimized => {
        if (!cancelled) {
          setOptimizedUrl(optimized);
          setIsLoading(false);
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err);
          setOptimizedUrl(url); // Fallback to original
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [url, config]);

  return { optimizedUrl, isLoading, error };
}

// Service worker registration for advanced caching (optional)
export function registerImageCacheServiceWorker(): Promise<void> {
  if ('serviceWorker' in navigator) {
    return navigator.serviceWorker.register('/image-cache-sw.js')
      .then(registration => {
        console.log('Image cache service worker registered:', registration);
      })
      .catch(error => {
        console.warn('Image cache service worker registration failed:', error);
      });
  }
  
  return Promise.resolve();
}

// React import for the hook
import React from 'react';