import { useEffect, useState } from 'react';

// Component to track and display SEO metrics
export default function SEOMetrics() {
  const [metrics, setMetrics] = useState({
    lcp: 0,
    fid: 0,
    cls: 0,
    pageLoad: 0
  });

  useEffect(() => {
    // Track page load time
    const loadTime = performance.timing?.loadEventEnd - performance.timing?.navigationStart;
    if (loadTime > 0) {
      setMetrics(prev => ({ ...prev, pageLoad: loadTime }));
    }

    // Web Vitals tracking
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'largest-contentful-paint') {
          setMetrics(prev => ({ ...prev, lcp: entry.startTime }));
        }
        
        if (entry.entryType === 'first-input') {
          const fidEntry = entry as any;
          const fid = fidEntry.processingStart - entry.startTime;
          setMetrics(prev => ({ ...prev, fid }));
        }
      }
    });

    try {
      observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input'] });
    } catch (e) {
      // Fallback for older browsers
    }

    // CLS tracking
    let cumulativeLayoutShift = 0;
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const clsEntry = entry as any;
        if (!clsEntry.hadRecentInput) {
          cumulativeLayoutShift += clsEntry.value;
          setMetrics(prev => ({ ...prev, cls: cumulativeLayoutShift }));
        }
      }
    });

    try {
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (e) {
      // Fallback for older browsers
    }

    return () => {
      observer.disconnect();
      clsObserver.disconnect();
    };
  }, []);

  // Only show in development
  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-black/80 text-white text-xs p-3 rounded-lg font-mono z-50">
      <div className="space-y-1">
        <div>LCP: {metrics.lcp.toFixed(0)}ms</div>
        <div>FID: {metrics.fid.toFixed(0)}ms</div>
        <div>CLS: {metrics.cls.toFixed(3)}</div>
        <div>Load: {metrics.pageLoad}ms</div>
      </div>
    </div>
  );
}

// Generate dynamic Open Graph images
export function generateOGImage(title: string, description: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext('2d');

  if (!ctx) return null;

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
  gradient.addColorStop(0, '#059669');
  gradient.addColorStop(1, '#0D9488');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1200, 630);

  // Title
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 48px Arial';
  ctx.textAlign = 'center';
  
  // Word wrap for title
  const words = title.split(' ');
  let line = '';
  let y = 250;
  
  for (const word of words) {
    const testLine = line + word + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > 1000 && line !== '') {
      ctx.fillText(line, 600, y);
      line = word + ' ';
      y += 60;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, 600, y);

  // Description
  ctx.font = '32px Arial';
  ctx.fillStyle = '#e5e7eb';
  const descWords = description.split(' ');
  line = '';
  y += 80;
  
  for (const word of descWords) {
    const testLine = line + word + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > 1000 && line !== '') {
      ctx.fillText(line, 600, y);
      line = word + ' ';
      y += 40;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, 600, y);

  // Logo placeholder
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.strokeRect(50, 50, 100, 100);
  ctx.fillStyle = '#ffffff';
  ctx.font = '16px Arial';
  ctx.textAlign = 'left';
  ctx.fillText('TicketScout', 60, 110);

  return canvas.toDataURL();
}

// Schema markup validator
export function validateSchemaMarkup() {
  const scripts = document.querySelectorAll('script[type="application/ld+json"]');
  const errors: string[] = [];

  scripts.forEach((script, index) => {
    try {
      const data = JSON.parse(script.textContent || '');
      
      // Basic validation
      if (!data['@context']) {
        errors.push(`Schema ${index + 1}: Missing @context`);
      }
      
      if (!data['@type']) {
        errors.push(`Schema ${index + 1}: Missing @type`);
      }
      
      // Organization validation
      if (data['@type'] === 'Organization') {
        if (!data.name) errors.push(`Schema ${index + 1}: Organization missing name`);
        if (!data.url) errors.push(`Schema ${index + 1}: Organization missing url`);
      }
      
      // Product validation
      if (data['@type'] === 'Product') {
        if (!data.offers) errors.push(`Schema ${index + 1}: Product missing offers`);
      }
      
    } catch (e) {
      errors.push(`Schema ${index + 1}: Invalid JSON`);
    }
  });

  if (process.env.NODE_ENV === 'development' && errors.length > 0) {
    console.warn('Schema markup validation errors:', errors);
  }

  return errors;
}

// Enhanced SEO audit component
export function SEOAudit() {
  const [audit, setAudit] = useState({
    title: '',
    description: '',
    h1Count: 0,
    imgAltMissing: 0,
    schemaErrors: [] as string[],
    canonicalUrl: '',
    metaKeywords: '',
    openGraphCount: 0,
    twitterCardCount: 0,
    internalLinksCount: 0,
    externalLinksCount: 0,
    imageCount: 0,
    hasRobotsMeta: false,
    hasViewportMeta: false,
    pageSizeKB: 0
  });

  useEffect(() => {
    const runAudit = () => {
      const title = document.title;
      const description = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
      const h1Count = document.querySelectorAll('h1').length;
      const imgAltMissing = document.querySelectorAll('img:not([alt])').length;
      const schemaErrors = validateSchemaMarkup();
      const canonicalUrl = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
      const metaKeywords = document.querySelector('meta[name="keywords"]')?.getAttribute('content') || '';
      const openGraphCount = document.querySelectorAll('meta[property^="og:"]').length;
      const twitterCardCount = document.querySelectorAll('meta[name^="twitter:"]').length;
      const internalLinks = document.querySelectorAll('a[href^="/"], a[href^="' + window.location.origin + '"]').length;
      const externalLinks = document.querySelectorAll('a[href^="http"]:not([href^="' + window.location.origin + '"])').length;
      const imageCount = document.querySelectorAll('img').length;
      const hasRobotsMeta = !!document.querySelector('meta[name="robots"]');
      const hasViewportMeta = !!document.querySelector('meta[name="viewport"]');
      
      // Calculate approximate page size
      const pageSize = new Blob([document.documentElement.outerHTML]).size / 1024;

      setAudit({
        title,
        description,
        h1Count,
        imgAltMissing,
        schemaErrors,
        canonicalUrl,
        metaKeywords,
        openGraphCount,
        twitterCardCount,
        internalLinksCount: internalLinks,
        externalLinksCount: externalLinks,
        imageCount,
        hasRobotsMeta,
        hasViewportMeta,
        pageSizeKB: pageSize
      });
    };

    // Run audit after page loads
    setTimeout(runAudit, 1500);
    
    // Re-run audit when location changes
    const handleLocationChange = () => {
      setTimeout(runAudit, 1000);
    };
    
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Only show in development
  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  return (
    <div className="fixed top-4 right-4 bg-white border border-gray-300 p-4 rounded-lg shadow-lg text-xs max-w-sm z-50 max-h-96 overflow-y-auto">
      <h3 className="font-bold mb-2 text-gray-900">SEO Audit Dashboard</h3>
      <div className="space-y-1">
        <div className={audit.title.length > 60 || audit.title.length < 30 ? 'text-red-600' : 'text-green-600'}>
          Title: {audit.title.length} chars {audit.title.length > 60 ? '(too long)' : audit.title.length < 30 ? '(too short)' : '(good)'}
        </div>
        <div className={audit.description.length > 160 || audit.description.length < 120 ? 'text-red-600' : 'text-green-600'}>
          Meta desc: {audit.description.length} chars {audit.description.length > 160 ? '(too long)' : audit.description.length < 120 ? '(too short)' : '(good)'}
        </div>
        <div className={audit.h1Count !== 1 ? 'text-red-600' : 'text-green-600'}>
          H1 tags: {audit.h1Count} {audit.h1Count !== 1 ? '(should be 1)' : '(good)'}
        </div>
        <div className={audit.imgAltMissing > 0 ? 'text-red-600' : 'text-green-600'}>
          Missing alt: {audit.imgAltMissing} {audit.imgAltMissing > 0 ? '(needs fixing)' : '(good)'}
        </div>
        <div className={audit.schemaErrors.length > 0 ? 'text-red-600' : 'text-green-600'}>
          Schema errors: {audit.schemaErrors.length} {audit.schemaErrors.length > 0 ? '(needs fixing)' : '(good)'}
        </div>
        <div className={!audit.canonicalUrl ? 'text-red-600' : 'text-green-600'}>
          Canonical URL: {audit.canonicalUrl ? '✓' : '✗'}
        </div>
        <div className={!audit.metaKeywords ? 'text-amber-600' : 'text-green-600'}>
          Keywords: {audit.metaKeywords ? '✓' : '✗'}
        </div>
        <div className={audit.openGraphCount < 4 ? 'text-amber-600' : 'text-green-600'}>
          Open Graph: {audit.openGraphCount} tags
        </div>
        <div className={audit.twitterCardCount < 3 ? 'text-amber-600' : 'text-green-600'}>
          Twitter Card: {audit.twitterCardCount} tags
        </div>
        <div className={audit.internalLinksCount < 5 ? 'text-amber-600' : 'text-green-600'}>
          Internal links: {audit.internalLinksCount}
        </div>
        <div className={audit.imageCount > 0 && audit.imgAltMissing === 0 ? 'text-green-600' : 'text-amber-600'}>
          Images: {audit.imageCount} total
        </div>
        <div className={!audit.hasRobotsMeta ? 'text-red-600' : 'text-green-600'}>
          Robots meta: {audit.hasRobotsMeta ? '✓' : '✗'}
        </div>
        <div className={!audit.hasViewportMeta ? 'text-red-600' : 'text-green-600'}>
          Viewport meta: {audit.hasViewportMeta ? '✓' : '✗'}
        </div>
        <div className={audit.pageSizeKB > 500 ? 'text-red-600' : audit.pageSizeKB > 200 ? 'text-amber-600' : 'text-green-600'}>
          Page size: {audit.pageSizeKB.toFixed(1)}KB
        </div>
      </div>
      
      {audit.schemaErrors.length > 0 && (
        <div className="mt-3 p-2 bg-red-50 rounded">
          <div className="font-semibold text-red-700 mb-1">Schema Issues:</div>
          {audit.schemaErrors.slice(0, 3).map((error, i) => (
            <div key={i} className="text-red-600 text-xs">{error}</div>
          ))}
        </div>
      )}
    </div>
  );
}
