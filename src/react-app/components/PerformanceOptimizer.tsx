import { memo, useEffect, useCallback, useMemo } from 'react';

// Performance monitoring and optimization utilities
export interface PerformanceMetrics {
  renderTime: number;
  componentName: string;
  timestamp: number;
}

// Performance monitoring hook
export function usePerformanceMonitor(componentName: string) {
  useEffect(() => {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      const renderTime = endTime - startTime;
      
      // Log slow renders (> 16ms for 60fps)
      if (renderTime > 16) {
        console.warn(`Slow render detected in ${componentName}: ${renderTime.toFixed(2)}ms`);
      }
      
      // Send to analytics if available
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'component_performance', {
          component_name: componentName,
          render_time: Math.round(renderTime),
          event_category: 'Performance'
        });
      }
    };
  });
}

// Simple debounce function
function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): T & { cancel: () => void } {
  let timeout: NodeJS.Timeout | null = null;
  
  const debounced = ((...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  }) as T & { cancel: () => void };
  
  debounced.cancel = () => {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
  };
  
  return debounced;
}

// Optimized debounced search hook
export function useDebouncedSearch<T>(
  searchFn: (query: string) => Promise<T[]>,
  delay: number = 300
) {
  const debouncedSearch = useMemo(
    () => debounce(searchFn, delay),
    [searchFn, delay]
  );

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  return debouncedSearch;
}

// Memory leak prevention for subscriptions
export function useSubscription<T>(
  subscribe: (callback: (data: T) => void) => () => void,
  deps: React.DependencyList
) {
  useEffect(() => {
    let unsubscribe: (() => void) | null = null;
    
    const callback = (_data: T) => {
      // Handle data updates
    };
    
    unsubscribe = subscribe(callback);
    
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, deps);
}

// Optimized intersection observer for lazy loading
export function useIntersectionObserver(
  callback: (entry: IntersectionObserverEntry) => void,
  options?: IntersectionObserverInit
) {
  const observer = useMemo(() => {
    if (typeof window === 'undefined' || !window.IntersectionObserver) {
      return null;
    }
    
    return new IntersectionObserver((entries) => {
      entries.forEach(callback);
    }, {
      rootMargin: '50px',
      threshold: 0.1,
      ...options
    });
  }, [callback, options]);

  useEffect(() => {
    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, [observer]);

  return observer;
}

// Performance optimized image component
export const OptimizedImage = memo<{
  src: string;
  alt: string;
  className?: string;
  lazy?: boolean;
  priority?: boolean;
  onLoad?: () => void;
  onError?: () => void;
}>(({ src, alt, className = '', lazy = true, priority = false, onLoad, onError }) => {
  const handleLoad = useCallback(() => {
    onLoad?.();
  }, [onLoad]);

  const handleError = useCallback((e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    // Fallback to placeholder
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMCAyN0M0LjUgMjcgMS41IDIwIDEuNSAyMEM0LjUgMjAgNy41IDI3IDIwIDI3WiIgZmlsbD0iIzlDQTNBRiIvPgo8L3N2Zz4K';
    onError?.();
  }, [onError]);

  return (
    <img
      src={src}
      alt={alt}
      className={`${className} transition-opacity duration-300`}
      loading={lazy && !priority ? 'lazy' : 'eager'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onLoad={handleLoad}
      onError={handleError}
    />
  );
});

OptimizedImage.displayName = 'OptimizedImage';

// Bundle size analyzer - development only
export function analyzeBundleSize() {
  if (process.env.NODE_ENV === 'development') {
    // Webpack Bundle Analyzer equivalent for Vite
    console.log('Bundle analysis would be performed here');
  }
}

// Critical resource preloader
export function preloadCriticalResources() {
  const criticalResources = [
    '/api/matches',
    '/api/leagues',
    '/api/teams'
  ];

  criticalResources.forEach(url => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'fetch';
    link.crossOrigin = 'anonymous';
    link.href = url;
    document.head.appendChild(link);
  });
}

// Service Worker registration for caching
export function registerServiceWorker() {
  if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    });
  }
}

// Memory usage monitor
export function useMemoryMonitor() {
  useEffect(() => {
    const checkMemory = () => {
      if ('memory' in performance) {
        const memory = (performance as any).memory;
        const used = memory.usedJSHeapSize / 1024 / 1024;
        const total = memory.totalJSHeapSize / 1024 / 1024;
        
        if (used > 100) { // Alert if using > 100MB
          console.warn(`High memory usage: ${used.toFixed(2)}MB / ${total.toFixed(2)}MB`);
        }
      }
    };

    const interval = setInterval(checkMemory, 30000); // Check every 30 seconds
    
    return () => clearInterval(interval);
  }, []);
}

// Component render optimization
export function withPerformanceTracking<P extends object>(
  Component: React.ComponentType<P>,
  componentName: string
) {
  const WrappedComponent = memo((props: P) => {
    usePerformanceMonitor(componentName);
    return <Component {...props} />;
  });
  
  WrappedComponent.displayName = `withPerformanceTracking(${componentName})`;
  return WrappedComponent;
}

export default {
  usePerformanceMonitor,
  useDebouncedSearch,
  useIntersectionObserver,
  OptimizedImage,
  withPerformanceTracking,
  preloadCriticalResources,
  registerServiceWorker,
  useMemoryMonitor
};
