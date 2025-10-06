import { useEffect } from 'react';

// Performance monitoring and optimization utilities
export function usePerformanceMonitoring() {
  useEffect(() => {
    // Core Web Vitals monitoring
    if ('web-vital' in window) {
      return;
    }

    // Monitor Largest Contentful Paint (LCP)
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'largest-contentful-paint') {
          console.log('LCP:', entry.startTime);
          // In production, send to analytics
        }
      }
    });

    try {
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
      // Fallback for older browsers
    }

    // Monitor First Input Delay (FID)
    const fidObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'first-input') {
          const fidEntry = entry as any; // Type assertion for FID specific properties
          const fid = fidEntry.processingStart - entry.startTime;
          console.log('FID:', fid);
          // In production, send to analytics
        }
      }
    });

    try {
      fidObserver.observe({ entryTypes: ['first-input'] });
    } catch (e) {
      // Fallback for older browsers
    }

    // Monitor Cumulative Layout Shift (CLS)
    let cumulativeLayoutShift = 0;
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const clsEntry = entry as any; // Type assertion for CLS specific properties
        if (!clsEntry.hadRecentInput) {
          cumulativeLayoutShift += clsEntry.value;
        }
      }
      console.log('CLS:', cumulativeLayoutShift);
    });

    try {
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (e) {
      // Fallback for older browsers
    }

    return () => {
      observer.disconnect();
      fidObserver.disconnect();
      clsObserver.disconnect();
    };
  }, []);
}

// Lazy loading component for images
interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function LazyImage({ 
  src, 
  alt, 
  className = '', 
  width, 
  height, 
  loading = 'lazy',
  fetchPriority = 'auto'
}: LazyImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      onError={(e) => {
        const target = e.target as HTMLImageElement;
        // Fallback image or retry logic
        if (!target.src.includes('placeholder')) {
          target.src = 'https://via.placeholder.com/400x300/E5E7EB/9CA3AF?text=Image+Not+Available';
        }
      }}
    />
  );
}

// Enhanced preload critical resources with better prioritisation
export function preloadCriticalResources() {
  // Only preload if not already done
  if (document.querySelector('[data-preload-complete]')) {
    return;
  }

  // Critical font loading with font-display: swap
  const fontLink = document.createElement('link');
  fontLink.rel = 'preload';
  fontLink.as = 'style';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
  fontLink.onload = () => {
    fontLink.rel = 'stylesheet';
  };
  document.head.appendChild(fontLink);

  // Preload critical images with high priority
  const criticalImages = [
    'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png'
  ];

  criticalImages.forEach(src => {
    if (!document.querySelector(`link[href="${src}"]`)) {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      link.fetchPriority = 'high';
      document.head.appendChild(link);
    }
  });

  // Mark as completed to avoid duplicate preloading
  const marker = document.createElement('meta');
  marker.setAttribute('data-preload-complete', 'true');
  document.head.appendChild(marker);
}

// Resource hints component with enhanced performance
export function ResourceHints() {
  useEffect(() => {
    // DNS prefetch for external domains (non-blocking)
    const domains = [
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'ticketmaster.co.uk',
      'uefa.com',
      'stubhub.co.uk',
      'viagogo.co.uk'
    ];

    domains.forEach(domain => {
      if (!document.querySelector(`link[href="//${domain}"]`)) {
        const link = document.createElement('link');
        link.rel = 'dns-prefetch';
        link.href = `//${domain}`;
        document.head.appendChild(link);
      }
    });

    // Preconnect to critical third-party origins
    const preconnectDomains = [
      { url: 'https://fonts.googleapis.com', crossOrigin: false },
      { url: 'https://fonts.gstatic.com', crossOrigin: true }
    ];

    preconnectDomains.forEach(({ url, crossOrigin }) => {
      if (!document.querySelector(`link[href="${url}"][rel="preconnect"]`)) {
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = url;
        if (crossOrigin) {
          link.crossOrigin = 'anonymous';
        }
        document.head.appendChild(link);
      }
    });

    // Preload critical API endpoints after initial render
    const timer = setTimeout(() => {
      const endpoints = ['/api/matches', '/api/leagues', '/api/teams'];
      endpoints.forEach(endpoint => {
        if (!document.querySelector(`link[href="${endpoint}"]`)) {
          const link = document.createElement('link');
          link.rel = 'preload';
          link.as = 'fetch';
          link.href = endpoint;
          link.crossOrigin = 'anonymous';
          document.head.appendChild(link);
        }
      });
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return null;
}

// Enhanced critical CSS inlining utility
export function inlineCriticalCSS() {
  // Check if critical CSS is already inlined
  if (document.querySelector('style[data-critical-css]')) {
    return;
  }

  const criticalCSS = `
    /* Additional critical CSS that wasn't inlined in HTML */
    
    /* Smooth transitions for better perceived performance */
    * {
      box-sizing: border-box;
    }
    
    /* Focus states for accessibility */
    *:focus-visible {
      outline: 2px solid #3b82f6;
      outline-offset: 2px;
    }
    
    /* Button and interactive elements */
    button, a {
      cursor: pointer;
      transition: all 0.15s ease-in-out;
    }
    
    button:focus, a:focus {
      outline: none;
    }
    
    /* Loading and error states */
    .loading {
      animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
    
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    
    /* Enhanced card styles */
    .card-hover:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
    }
    
    /* Utility classes */
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }
  `;

  const style = document.createElement('style');
  style.setAttribute('data-critical-css', 'true');
  style.textContent = criticalCSS;
  document.head.appendChild(style);
}

// Optimised Service Worker registration
export function registerServiceWorker() {
  if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
    // Register service worker after the page has finished loading
    window.addEventListener('load', () => {
      // Use requestIdleCallback for better performance
      const registerSW = () => {
        navigator.serviceWorker.register('/sw.js')
          .then((registration) => {
            console.log('SW registered: ', registration);
            
            // Update service worker if new version is available
            registration.addEventListener('updatefound', () => {
              const newWorker = registration.installing;
              if (newWorker) {
                newWorker.addEventListener('statechange', () => {
                  if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                    // New service worker available, prompt user to refresh
                    if (confirm('New version available! Refresh to update?')) {
                      window.location.reload();
                    }
                  }
                });
              }
            });
          })
          .catch((registrationError) => {
            console.log('SW registration failed: ', registrationError);
          });
      };

      if ('requestIdleCallback' in window) {
        requestIdleCallback(registerSW);
      } else {
        setTimeout(registerSW, 1000);
      }
    });
  }
}

// Enhanced performance optimization hooks
export function useImageOptimization() {
  useEffect(() => {
    let imageObserver: IntersectionObserver | null = null;

    // Enhanced intersection observer with better performance
    const observeImages = () => {
      imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            const dataSrc = img.getAttribute('data-src');
            if (dataSrc) {
              // Preload the image before setting src
              const tempImg = new Image();
              tempImg.onload = () => {
                img.src = dataSrc;
                img.classList.remove('lazy');
                img.classList.add('lazy-loaded');
              };
              tempImg.src = dataSrc;
              img.removeAttribute('data-src');
            }
            observer.unobserve(img);
          }
        });
      }, {
        // Load images 100px before they enter viewport
        rootMargin: '100px 0px',
        threshold: 0.01
      });

      // Observe all lazy images
      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver?.observe(img);
      });
    };

    // Enable native lazy loading if supported, otherwise use intersection observer
    if ('loading' in HTMLImageElement.prototype) {
      const images = document.querySelectorAll('img[data-src]');
      images.forEach(img => {
        const imgElement = img as HTMLImageElement;
        const dataSrc = imgElement.getAttribute('data-src');
        if (dataSrc) {
          imgElement.src = dataSrc;
          imgElement.loading = 'lazy';
          imgElement.removeAttribute('data-src');
        }
      });
    } else {
      observeImages();
    }

    return () => {
      if (imageObserver) {
        imageObserver.disconnect();
      }
    };
  }, []);
}

// Enhanced critical resource loading with better timing
export function useCriticalResourceLoading() {
  useEffect(() => {
    // Immediately inline critical CSS
    inlineCriticalCSS();
    
    // Preload critical resources
    preloadCriticalResources();
    
    // Register service worker after initial render
    const timer = setTimeout(() => {
      registerServiceWorker();
    }, 2000);

    return () => clearTimeout(timer);
  }, []);
}

// Font loading optimization
export function optimizeFontLoading() {
  // Use font-display: swap for better perceived performance
  const fontCSS = `
    @font-face {
      font-family: 'Inter';
      font-style: normal;
      font-weight: 400;
      font-display: swap;
      src: url(https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2) format('woff2');
    }
    @font-face {
      font-family: 'Inter';
      font-style: normal;
      font-weight: 500;
      font-display: swap;
      src: url(https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuI6fAZ9hiA.woff2) format('woff2');
    }
    @font-face {
      font-family: 'Inter';
      font-style: normal;
      font-weight: 600;
      font-display: swap;
      src: url(https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGKfAZ9hiA.woff2) format('woff2');
    }
    @font-face {
      font-family: 'Inter';
      font-style: normal;
      font-weight: 700;
      font-display: swap;
      src: url(https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuFuYAZ9hiA.woff2) format('woff2');
    }
  `;

  const style = document.createElement('style');
  style.textContent = fontCSS;
  document.head.appendChild(style);
}
