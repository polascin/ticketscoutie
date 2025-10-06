import { useEffect } from 'react';

// Enhanced SEO utilities and components
export interface SEOOptions {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  structuredData?: any;
  robots?: string;
  alternateUrls?: Record<string, string>;
}

// Enhanced critical CSS injection with better performance
export function injectCriticalCSS(css: string) {
  if (typeof document !== 'undefined' && !document.querySelector(`style[data-critical]`)) {
    const style = document.createElement('style');
    style.setAttribute('data-critical', 'true');
    style.textContent = css;
    // Insert at the beginning for highest priority
    document.head.insertBefore(style, document.head.firstChild);
  }
}

// Enhanced preload critical resources with priority hints
export function preloadCriticalResources() {
  const criticalResources = [
    { 
      href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap', 
      as: 'style',
      priority: 'high'
    },
    { 
      href: 'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png', 
      as: 'image',
      priority: 'high'
    }
  ];

  criticalResources.forEach(resource => {
    if (!document.querySelector(`link[href="${resource.href}"]`)) {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = resource.href;
      link.as = resource.as;
      
      if (resource.priority === 'high') {
        link.fetchPriority = 'high';
      }
      
      if (resource.as === 'style') {
        link.onload = () => {
          link.rel = 'stylesheet';
        };
        
        // Fallback for browsers that don't support onload on link elements
        const timer = setTimeout(() => {
          if (link.rel !== 'stylesheet') {
            link.rel = 'stylesheet';
          }
        }, 100);
        
        link.onerror = () => {
          clearTimeout(timer);
          console.warn(`Failed to load critical resource: ${resource.href}`);
        };
      }
      
      document.head.appendChild(link);
    }
  });

  // Preload critical API endpoints with fetch priority
  const criticalEndpoints = [
    '/api/matches',
    '/api/leagues', 
    '/api/teams'
  ];

  // Use requestIdleCallback for non-critical preloading
  const preloadEndpoints = () => {
    criticalEndpoints.forEach(endpoint => {
      if (!document.querySelector(`link[href="${endpoint}"]`)) {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'fetch';
        link.href = endpoint;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
      }
    });
  };

  if ('requestIdleCallback' in window) {
    requestIdleCallback(preloadEndpoints);
  } else {
    setTimeout(preloadEndpoints, 100);
  }
}

// Enhanced lazy loading with intersection observer v2 features
export function useLazyLoading() {
  useEffect(() => {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            const src = img.dataset.src;
            if (src) {
              // Add fade-in transition
              img.style.transition = 'opacity 0.3s ease-in-out';
              
              // Create a new image to preload
              const tempImg = new Image();
              tempImg.onload = () => {
                img.src = src;
                img.classList.remove('lazy');
                img.classList.add('lazy-loaded');
                img.style.opacity = '1';
              };
              
              tempImg.onerror = () => {
                img.src = 'https://via.placeholder.com/400x300/E5E7EB/9CA3AF?text=Image+Not+Available';
                img.classList.add('lazy-loaded');
              };
              
              tempImg.src = src;
              img.removeAttribute('data-src');
              imageObserver.unobserve(img);
            }
          }
        });
      }, {
        // More aggressive preloading
        rootMargin: '100px 0px',
        threshold: 0.01
      });

      // Observe lazy images
      const lazyImages = document.querySelectorAll('img.lazy');
      lazyImages.forEach(img => imageObserver.observe(img));

      return () => imageObserver.disconnect();
    }
  }, []);
}

// Enhanced meta tag management with better performance
export function updateMetaTags(options: SEOOptions) {
  const {
    title,
    description,
    keywords = [],
    canonicalUrl,
    ogImage,
    ogType = 'website',
    twitterCard = 'summary_large_image',
    robots = 'index, follow, max-image-preview:large',
    alternateUrls = {}
  } = options;

  // Batch DOM updates for better performance
  const updates: (() => void)[] = [];

  // Update title
  if (title) {
    updates.push(() => document.title = title);
    updates.push(() => updateOrCreateMeta('property', 'og:title', title));
    updates.push(() => updateOrCreateMeta('name', 'twitter:title', title));
  }

  // Update description
  if (description) {
    updates.push(() => updateOrCreateMeta('name', 'description', description));
    updates.push(() => updateOrCreateMeta('property', 'og:description', description));
    updates.push(() => updateOrCreateMeta('name', 'twitter:description', description));
  }

  // Update keywords
  if (keywords.length > 0) {
    updates.push(() => updateOrCreateMeta('name', 'keywords', keywords.join(', ')));
  }

  // Update robots
  updates.push(() => updateOrCreateMeta('name', 'robots', robots));

  // Update Open Graph
  if (ogImage) {
    updates.push(() => updateOrCreateMeta('property', 'og:image', ogImage));
    updates.push(() => updateOrCreateMeta('name', 'twitter:image', ogImage));
  }
  
  updates.push(() => updateOrCreateMeta('property', 'og:type', ogType));
  updates.push(() => updateOrCreateMeta('name', 'twitter:card', twitterCard));

  // Update canonical URL
  if (canonicalUrl) {
    updates.push(() => updateOrCreateLink('canonical', canonicalUrl));
    updates.push(() => updateOrCreateMeta('property', 'og:url', canonicalUrl));
  }

  // Update alternate URLs
  Object.entries(alternateUrls).forEach(([lang, url]) => {
    updates.push(() => updateOrCreateLink('alternate', url, { hreflang: lang }));
  });

  // Execute all updates
  updates.forEach(update => update());
}

function updateOrCreateMeta(attribute: string, value: string, content: string) {
  let meta = document.querySelector(`meta[${attribute}="${value}"]`);
  
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, value);
    document.head.appendChild(meta);
  }
  
  meta.setAttribute('content', content);
}

function updateOrCreateLink(rel: string, href: string, attrs: Record<string, string> = {}) {
  const selector = Object.keys(attrs).length > 0 
    ? `link[rel="${rel}"][${Object.keys(attrs)[0]}="${Object.values(attrs)[0]}"]`
    : `link[rel="${rel}"]`;
    
  let link = document.querySelector(selector);
  
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    Object.entries(attrs).forEach(([key, value]) => {
      link?.setAttribute(key, value);
    });
    document.head.appendChild(link);
  }
  
  link.setAttribute('href', href);
}

// Enhanced Web Vitals monitoring with better tracking
export function useWebVitals() {
  useEffect(() => {
    const vitalsData: { [key: string]: number } = {};

    // LCP (Largest Contentful Paint)
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      vitalsData.lcp = lastEntry.startTime;
      console.log('LCP:', lastEntry.startTime);
      
      // Send to analytics if needed
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'web_vitals', {
          name: 'LCP',
          value: Math.round(lastEntry.startTime),
          event_category: 'Web Vitals'
        });
      }
    });

    // FID (First Input Delay)
    const fidObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry: any) => {
        const fid = entry.processingStart - entry.startTime;
        vitalsData.fid = fid;
        console.log('FID:', fid);
        
        if (typeof window !== 'undefined' && (window as any).gtag) {
          (window as any).gtag('event', 'web_vitals', {
            name: 'FID',
            value: Math.round(fid),
            event_category: 'Web Vitals'
          });
        }
      });
    });

    // CLS (Cumulative Layout Shift)
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry: any) => {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
        }
      });
      
      vitalsData.cls = clsValue;
      console.log('CLS:', clsValue);
      
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'web_vitals', {
          name: 'CLS',
          value: Math.round(clsValue * 1000),
          event_category: 'Web Vitals'
        });
      }
    });

    // FCP (First Contentful Paint)
    const fcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach(entry => {
        if (entry.name === 'first-contentful-paint') {
          vitalsData.fcp = entry.startTime;
          console.log('FCP:', entry.startTime);
          
          if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('event', 'web_vitals', {
              name: 'FCP',
              value: Math.round(entry.startTime),
              event_category: 'Web Vitals'
            });
          }
        }
      });
    });

    try {
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      fidObserver.observe({ entryTypes: ['first-input'] });
      clsObserver.observe({ entryTypes: ['layout-shift'] });
      fcpObserver.observe({ entryTypes: ['paint'] });
    } catch (e) {
      console.warn('Performance Observer not supported');
    }

    // Send combined vitals data on page unload
    const sendVitals = () => {
      if (Object.keys(vitalsData).length > 0) {
        console.log('Web Vitals Summary:', vitalsData);
      }
    };

    window.addEventListener('beforeunload', sendVitals);

    return () => {
      lcpObserver.disconnect();
      fidObserver.disconnect();
      clsObserver.disconnect();
      fcpObserver.disconnect();
      window.removeEventListener('beforeunload', sendVitals);
    };
  }, []);
}

// JSON-LD structured data injection
export function injectStructuredData(data: any, id?: string) {
  // Remove existing script if updating
  if (id) {
    const existing = document.getElementById(id);
    if (existing) {
      existing.remove();
    }
  }

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  if (id) script.id = id;
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

// Enhanced page-specific SEO optimization
export function usePageSEO(options: SEOOptions) {
  useEffect(() => {
    // Use requestIdleCallback for non-critical SEO updates
    const updateSEO = () => {
      updateMetaTags(options);
      
      if (options.structuredData) {
        injectStructuredData(options.structuredData, 'page-structured-data');
      }
    };

    if ('requestIdleCallback' in window) {
      requestIdleCallback(updateSEO);
    } else {
      setTimeout(updateSEO, 0);
    }

    // Cleanup on unmount
    return () => {
      const script = document.getElementById('page-structured-data');
      if (script) {
        script.remove();
      }
    };
  }, [JSON.stringify(options)]);
}

// Enhanced image optimization with WebP and AVIF support
export function OptimizedImage({ 
  src, 
  alt, 
  className = '', 
  lazy = true,
  webpSrc,
  avifSrc,
  sizes,
  ...props 
}: {
  src: string;
  alt: string;
  className?: string;
  lazy?: boolean;
  webpSrc?: string;
  avifSrc?: string;
  sizes?: string;
  [key: string]: any;
}) {
  const imgProps: any = {
    alt,
    className: `${className} ${lazy ? 'lazy' : ''}`,
    loading: lazy ? 'lazy' : 'eager',
    decoding: 'async',
    ...props
  };

  // Set fetchPriority for above-the-fold images
  if (!lazy) {
    imgProps.fetchPriority = 'high';
  }

  if (lazy) {
    imgProps['data-src'] = src;
    imgProps.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMSIgaGVpZ2h0PSIxIiB2aWV3Qm94PSIwIDAgMSAxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IGZpbGw9IiNmNWY1ZjUiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiLz48L3N2Zz4=';
    // Initial opacity for fade-in effect
    imgProps.style = { opacity: 0, ...imgProps.style };
  } else {
    imgProps.src = src;
  }

  if (sizes) {
    imgProps.sizes = sizes;
  }

  // Use picture element for modern image formats
  if (avifSrc || webpSrc) {
    return (
      <picture>
        {avifSrc && (
          <source
            srcSet={lazy ? undefined : avifSrc}
            data-srcset={lazy ? avifSrc : undefined}
            type="image/avif"
            sizes={sizes}
          />
        )}
        {webpSrc && (
          <source
            srcSet={lazy ? undefined : webpSrc}
            data-srcset={lazy ? webpSrc : undefined}
            type="image/webp"
            sizes={sizes}
          />
        )}
        <img {...imgProps} />
      </picture>
    );
  }

  return <img {...imgProps} />;
}

// Updated Local Business structured data for TicketScoutie
export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "TicketScoutie",
    "image": "https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Football Lane",
      "addressLocality": "London",
      "postalCode": "SW1A 1AA",
      "addressCountry": "GB"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 51.5074,
      "longitude": -0.1278
    },
    "telephone": "+44-20-7123-4567",
    "email": "support@ticketscoutie.com",
    "url": "https://ticketscoutie.org",
    "sameAs": [
      "https://twitter.com/ticketscoutie",
      "https://facebook.com/ticketscoutie",
      "https://linkedin.com/company/ticketscoutie"
    ],
    "openingHours": "Mo-Fr 09:00-18:00",
    "priceRange": "£9.99-£199.99"
  };
}

// Updated Article structured data for TicketScoutie
export function generateArticleSchema(article: {
  title: string;
  description: string;
  author: string;
  publishDate: string;
  modifyDate?: string;
  imageUrl?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.description,
    "author": {
      "@type": "Person",
      "name": article.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "TicketScoutie",
      "logo": {
        "@type": "ImageObject",
        "url": "https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo.png"
      }
    },
    "datePublished": article.publishDate,
    "dateModified": article.modifyDate || article.publishDate,
    "image": article.imageUrl || "https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png"
  };
}
