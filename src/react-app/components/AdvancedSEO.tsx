import { useEffect } from 'react';
import { useLocation } from 'react-router';

// Advanced SEO optimization hooks and components
interface AdvancedSEOProps {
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
  breadcrumbs?: Array<{ name: string; url: string }>;
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

// Core Web Vitals optimization
export function useWebVitalsOptimization() {
  useEffect(() => {
    // Optimize LCP (Largest Contentful Paint)
    const optimizeLCP = () => {
      // Preload critical hero images
      const heroImages = [
        'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png'
      ];
      
      heroImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        link.fetchPriority = 'high';
        document.head.appendChild(link);
      });

      // Optimize font loading for LCP
      const fontOptimizations = [
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap'
      ];
      
      fontOptimizations.forEach(href => {
        if (!document.querySelector(`link[href="${href}"]`)) {
          const link = document.createElement('link');
          link.rel = 'preload';
          link.as = 'style';
          link.href = href;
          link.onload = () => { link.rel = 'stylesheet'; };
          document.head.appendChild(link);
        }
      });
    };

    // Optimize CLS (Cumulative Layout Shift)
    const optimizeCLS = () => {
      // Add aspect ratio containers for images to prevent layout shift
      const images = document.querySelectorAll('img[data-aspect-ratio]');
      images.forEach(img => {
        const container = img.parentElement;
        if (container && !container.classList.contains('aspect-ratio-container')) {
          const aspectRatio = img.getAttribute('data-aspect-ratio') || '16/9';
          container.style.aspectRatio = aspectRatio;
          container.classList.add('aspect-ratio-container');
        }
      });

      // Reserve space for dynamic content
      const placeholders = document.querySelectorAll('[data-skeleton-height]');
      placeholders.forEach(el => {
        const height = el.getAttribute('data-skeleton-height');
        if (height && el instanceof HTMLElement) {
          el.style.minHeight = height;
        }
      });
    };

    // Optimize FID (First Input Delay) 
    const optimizeFID = () => {
      // Defer non-critical JavaScript
      if ('requestIdleCallback' in window) {
        const deferredScripts = document.querySelectorAll('script[data-defer-idle]');
        deferredScripts.forEach(script => {
          requestIdleCallback(() => {
            const newScript = document.createElement('script');
            newScript.src = script.getAttribute('src') || '';
            newScript.async = true;
            document.head.appendChild(newScript);
          });
        });
      }
    };

    optimizeLCP();
    optimizeCLS();
    optimizeFID();

    // Monitor and report Core Web Vitals
    if ('PerformanceObserver' in window) {
      const vitalsData: Record<string, number> = {};

      // LCP Observer
      try {
        new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          vitalsData.lcp = lastEntry.startTime;
          
          // Send to analytics
          if (typeof window !== 'undefined' && 'gtag' in window) {
            (window as any).gtag('event', 'web_vitals', {
              name: 'LCP',
              value: Math.round(lastEntry.startTime),
              event_category: 'Performance'
            });
          }
        }).observe({ entryTypes: ['largest-contentful-paint'] });

        // FID Observer
        new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry: any) => {
            const fid = entry.processingStart - entry.startTime;
            vitalsData.fid = fid;
            
            if (typeof window !== 'undefined' && 'gtag' in window) {
              (window as any).gtag('event', 'web_vitals', {
                name: 'FID',
                value: Math.round(fid),
                event_category: 'Performance'
              });
            }
          });
        }).observe({ entryTypes: ['first-input'] });

        // CLS Observer
        let clsValue = 0;
        new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry: any) => {
            if (!entry.hadRecentInput) {
              clsValue += entry.value;
            }
          });
          
          vitalsData.cls = clsValue;
          
          if (typeof window !== 'undefined' && 'gtag' in window) {
            (window as any).gtag('event', 'web_vitals', {
              name: 'CLS',
              value: Math.round(clsValue * 1000),
              event_category: 'Performance'
            });
          }
        }).observe({ entryTypes: ['layout-shift'] });
      } catch (error) {
        console.warn('Performance Observer not supported:', error);
      }
    }

  }, []);
}

// Advanced structured data management
export function useAdvancedStructuredData(data: any, id: string = 'advanced-structured-data') {
  useEffect(() => {
    if (!data) return;

    // Remove existing structured data
    const existing = document.getElementById(id);
    if (existing) {
      existing.remove();
    }

    // Validate and enhance structured data
    const enhancedData = {
      ...data,
      "@context": data["@context"] || "https://schema.org"
    };

    // Add common properties if missing
    if (!enhancedData.url && typeof window !== 'undefined') {
      enhancedData.url = window.location.href;
    }

    if (!enhancedData.dateModified) {
      enhancedData.dateModified = new Date().toISOString();
    }

    // Create and inject script
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.textContent = JSON.stringify(enhancedData);
    document.head.appendChild(script);

    return () => {
      const element = document.getElementById(id);
      if (element) {
        element.remove();
      }
    };
  }, [data, id]);
}

// Enhanced meta tags with validation
export function useAdvancedMetaTags(props: AdvancedSEOProps) {
  const location = useLocation();

  useEffect(() => {
    const {
      title,
      description,
      keywords = [],
      canonicalUrl,
      ogImage,
      ogType = 'website',
      twitterCard = 'summary_large_image',
      robots = 'index, follow, max-image-preview:large',
      alternateUrls = {},
      author,
      publishedTime,
      modifiedTime
    } = props;

    const currentUrl = `https://ticketscoutie.mocha.app${location.pathname}${location.search}`;

    // Helper function to update or create meta tags
    const updateMeta = (selector: string, content: string, attribute: string = 'content') => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        if (selector.includes('property=')) {
          const property = selector.match(/property="([^"]+)"/)?.[1];
          if (property) element.setAttribute('property', property);
        } else if (selector.includes('name=')) {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) element.setAttribute('name', name);
        }
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, content);
    };

    // Update basic meta tags
    if (title) {
      document.title = title.length > 60 ? title.substring(0, 57) + '...' : title;
      updateMeta('meta[property="og:title"]', title);
      updateMeta('meta[name="twitter:title"]', title);
    }

    if (description) {
      const optimizedDescription = description.length > 160 ? 
        description.substring(0, 157) + '...' : description;
      updateMeta('meta[name="description"]', optimizedDescription);
      updateMeta('meta[property="og:description"]', optimizedDescription);
      updateMeta('meta[name="twitter:description"]', optimizedDescription);
    }

    if (keywords.length > 0) {
      updateMeta('meta[name="keywords"]', keywords.join(', '));
    }

    // Update robots
    updateMeta('meta[name="robots"]', robots);

    // Update Open Graph tags
    updateMeta('meta[property="og:type"]', ogType);
    updateMeta('meta[property="og:url"]', canonicalUrl || currentUrl);
    updateMeta('meta[property="og:site_name"]', 'TicketScoutie');
    updateMeta('meta[property="og:locale"]', 'en_GB');

    if (ogImage) {
      updateMeta('meta[property="og:image"]', ogImage);
      updateMeta('meta[property="og:image:alt"]', `${title || 'TicketScoutie'} - Football Ticket Monitoring`);
      updateMeta('meta[property="og:image:width"]', '1200');
      updateMeta('meta[property="og:image:height"]', '630');
      updateMeta('meta[property="og:image:type"]', 'image/png');
    }

    // Update Twitter Card tags
    updateMeta('meta[name="twitter:card"]', twitterCard);
    updateMeta('meta[name="twitter:site"]', '@ticketscoutie');
    updateMeta('meta[name="twitter:creator"]', '@ticketscoutie');
    if (ogImage) {
      updateMeta('meta[name="twitter:image"]', ogImage);
      updateMeta('meta[name="twitter:image:alt"]', `${title || 'TicketScoutie'} - Football Ticket Monitoring`);
    }

    // Update article meta tags if applicable
    if (author) {
      updateMeta('meta[name="author"]', author);
      updateMeta('meta[property="article:author"]', author);
    }

    if (publishedTime) {
      updateMeta('meta[property="article:published_time"]', publishedTime);
    }

    if (modifiedTime) {
      updateMeta('meta[property="article:modified_time"]', modifiedTime);
    }

    // Update canonical URL
    const updateLink = (rel: string, href: string, attrs: Record<string, string> = {}) => {
      const selector = `link[rel="${rel}"]`;
      let element = document.querySelector(selector) as HTMLLinkElement;
      
      if (!element) {
        element = document.createElement('link');
        element.rel = rel;
        Object.entries(attrs).forEach(([key, value]) => {
          element.setAttribute(key, value);
        });
        document.head.appendChild(element);
      }
      
      element.href = href;
    };

    if (canonicalUrl) {
      updateLink('canonical', canonicalUrl);
    } else {
      updateLink('canonical', currentUrl);
    }

    // Update alternate URLs for international SEO
    Object.entries(alternateUrls).forEach(([lang, url]) => {
      updateLink('alternate', url, { hreflang: lang });
    });

    // Add DNS prefetch for performance
    const prefetchDomains = [
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com',
      'https://mocha-cdn.com',
      'https://www.googletagmanager.com'
    ];

    prefetchDomains.forEach(domain => {
      if (!document.querySelector(`link[href="${domain}"]`)) {
        const link = document.createElement('link');
        link.rel = 'dns-prefetch';
        link.href = domain;
        document.head.appendChild(link);
      }
    });

  }, [props, location]);
}

// Breadcrumb structured data component
interface BreadcrumbProps {
  items: Array<{ name: string; url: string }>;
  className?: string;
}

export function SEOBreadcrumbs({ items, className = "" }: BreadcrumbProps) {
  useAdvancedStructuredData({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  }, 'breadcrumb-structured-data');

  return (
    <nav className={`text-sm breadcrumbs ${className}`} aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2" itemScope itemType="https://schema.org/BreadcrumbList">
        {items.map((item, index) => (
          <li 
            key={index} 
            className="flex items-center"
            itemProp="itemListElement" 
            itemScope 
            itemType="https://schema.org/ListItem"
          >
            {index > 0 && (
              <span className="mx-2 text-gray-400" aria-hidden="true">/</span>
            )}
            {index === items.length - 1 ? (
              <span 
                className="text-gray-600 font-medium" 
                itemProp="name"
                aria-current="page"
              >
                {item.name}
              </span>
            ) : (
              <a 
                href={item.url} 
                className="text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                itemProp="item"
              >
                <span itemProp="name">{item.name}</span>
              </a>
            )}
            <meta itemProp="position" content={(index + 1).toString()} />
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Enhanced image component with SEO optimization
interface SEOImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  width?: number;
  height?: number;
  lazy?: boolean;
  priority?: boolean;
  sizes?: string;
  webpSrc?: string;
  avifSrc?: string;
}

export function SEOOptimizedImage({
  src,
  alt,
  title,
  className = "",
  width,
  height,
  lazy = true,
  priority = false,
  sizes,
  webpSrc,
  avifSrc,
  ...props
}: SEOImageProps) {
  const imgProps: any = {
    alt: alt || "",
    title: title || alt,
    className: `seo-image ${className}`,
    loading: priority ? 'eager' : lazy ? 'lazy' : 'auto',
    decoding: 'async',
    ...props
  };

  if (width) imgProps.width = width;
  if (height) imgProps.height = height;
  if (sizes) imgProps.sizes = sizes;
  
  // Set fetchPriority for above-the-fold images
  if (priority) {
    imgProps.fetchPriority = 'high';
  }

  // Lazy loading implementation
  if (lazy && !priority) {
    imgProps['data-src'] = src;
    imgProps.src = `data:image/svg+xml;base64,${btoa(
      `<svg width="${width || 400}" height="${height || 300}" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#f3f4f6"/>
        <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#9ca3af" font-family="Arial, sans-serif" font-size="14">Loading...</text>
       </svg>`
    )}`;
    imgProps.style = { opacity: 0, ...imgProps.style };
  } else {
    imgProps.src = src;
  }

  // Use picture element for modern formats
  if (avifSrc || webpSrc) {
    return (
      <picture>
        {avifSrc && (
          <source
            srcSet={priority ? avifSrc : undefined}
            data-srcset={lazy && !priority ? avifSrc : undefined}
            type="image/avif"
            sizes={sizes}
          />
        )}
        {webpSrc && (
          <source
            srcSet={priority ? webpSrc : undefined}
            data-srcset={lazy && !priority ? webpSrc : undefined}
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

// Page-specific SEO hook combining all optimizations
export function usePageSEO(props: AdvancedSEOProps) {
  useAdvancedMetaTags(props);
  useWebVitalsOptimization();
  
  if (props.structuredData) {
    useAdvancedStructuredData(props.structuredData);
  }

  // Auto-generate FAQ structured data for relevant pages
  useEffect(() => {
    if (props.title?.toLowerCase().includes('pricing') || 
        props.title?.toLowerCase().includes('faq') ||
        window.location.pathname === '/') {
      
      const faqData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is TicketScoutie?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "TicketScoutie is a smart football ticket monitoring service that tracks ticket availability across multiple platforms for Premier League, Champions League, and other European matches."
            }
          },
          {
            "@type": "Question", 
            "name": "How fast are your ticket alerts?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our alerts are typically sent within 30-60 seconds of tickets becoming available. We use real-time monitoring technology to ensure you're among the first to know."
            }
          },
          {
            "@type": "Question",
            "name": "Which platforms do you monitor?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We monitor 16+ official ticket platforms including Ticketmaster, UEFA's official portal, club stores, and authorised resellers across the UK and Europe."
            }
          }
        ]
      };

      useAdvancedStructuredData(faqData, 'faq-structured-data');
    }
  }, [props.title]);
}

// Export advanced SEO utilities
export const SEOUtils = {
  // Generate optimized meta description
  generateMetaDescription: (content: string, maxLength: number = 160): string => {
    if (content.length <= maxLength) return content;
    
    const truncated = content.substring(0, maxLength - 3);
    const lastSpace = truncated.lastIndexOf(' ');
    
    return truncated.substring(0, lastSpace) + '...';
  },

  // Generate SEO-friendly URL slug
  generateSlug: (title: string): string => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  },

  // Validate structured data
  validateStructuredData: (data: any): boolean => {
    if (!data || typeof data !== 'object') return false;
    if (!data['@context'] || !data['@type']) return false;
    return true;
  },

  // Generate social sharing URLs
  generateSharingUrls: (url: string, title: string, description: string = '') => ({
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(title + ' ' + url)}`,
    email: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(description + '\n\n' + url)}`
  })
};
