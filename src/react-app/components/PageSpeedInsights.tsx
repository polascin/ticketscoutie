import { useEffect, useState } from 'react';

interface PageSpeedMetrics {
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
  ttfb: number; // Time to First Byte
  score: number;
}

export default function PageSpeedInsights() {
  const [metrics, setMetrics] = useState<PageSpeedMetrics>({
    fcp: 0,
    lcp: 0,
    fid: 0,
    cls: 0,
    ttfb: 0,
    score: 0
  });

  const [recommendations, setRecommendations] = useState<string[]>([]);

  useEffect(() => {
    // Collect performance metrics
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    const ttfb = navigation.responseStart - navigation.requestStart;

    // Web Vitals observers
    const perfObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        switch (entry.entryType) {
          case 'paint':
            if (entry.name === 'first-contentful-paint') {
              setMetrics(prev => ({ ...prev, fcp: entry.startTime }));
            }
            break;
          case 'largest-contentful-paint':
            setMetrics(prev => ({ ...prev, lcp: entry.startTime }));
            break;
          case 'first-input':
            const fidEntry = entry as any;
            const fid = fidEntry.processingStart - entry.startTime;
            setMetrics(prev => ({ ...prev, fid }));
            break;
          case 'layout-shift':
            const clsEntry = entry as any;
            if (!clsEntry.hadRecentInput) {
              setMetrics(prev => ({ 
                ...prev, 
                cls: prev.cls + clsEntry.value 
              }));
            }
            break;
        }
      }
    });

    try {
      perfObserver.observe({
        entryTypes: ['paint', 'largest-contentful-paint', 'first-input', 'layout-shift']
      });
    } catch (e) {
      console.warn('Performance Observer not supported');
    }

    setMetrics(prev => ({ ...prev, ttfb }));

    // Generate recommendations based on metrics
    const generateRecommendations = () => {
      const recs: string[] = [];
      
      if (metrics.lcp > 2500) {
        recs.push('Optimize LCP: Consider lazy loading below-the-fold images');
      }
      if (metrics.fid > 100) {
        recs.push('Improve FID: Reduce JavaScript execution time');
      }
      if (metrics.cls > 0.1) {
        recs.push('Fix CLS: Add size attributes to images and ads');
      }
      if (metrics.fcp > 1800) {
        recs.push('Optimize FCP: Minimize render-blocking resources');
      }
      if (ttfb > 800) {
        recs.push('Improve TTFB: Optimize server response time');
      }
      
      // Resource-specific recommendations
      const resources = performance.getEntriesByType('resource');
      const largeImages = resources.filter(r => 
        r.name.match(/\.(jpg|jpeg|png|gif|webp)$/i) && 
        (r as any).transferSize > 100000
      );
      
      if (largeImages.length > 0) {
        recs.push('Compress large images: Found images over 100KB');
      }

      const unoptimizedCSS = resources.filter(r => 
        r.name.includes('.css') && 
        (r as any).transferSize > 50000
      );

      if (unoptimizedCSS.length > 0) {
        recs.push('Optimize CSS: Consider critical CSS inlining');
      }

      setRecommendations(recs);
    };

    // Calculate overall performance score
    const calculateScore = () => {
      let score = 100;
      
      // LCP scoring (0-2.5s = good, 2.5-4s = needs improvement, >4s = poor)
      if (metrics.lcp > 4000) score -= 30;
      else if (metrics.lcp > 2500) score -= 15;
      
      // FID scoring (0-100ms = good, 100-300ms = needs improvement, >300ms = poor)
      if (metrics.fid > 300) score -= 25;
      else if (metrics.fid > 100) score -= 10;
      
      // CLS scoring (0-0.1 = good, 0.1-0.25 = needs improvement, >0.25 = poor)
      if (metrics.cls > 0.25) score -= 25;
      else if (metrics.cls > 0.1) score -= 10;
      
      // FCP scoring
      if (metrics.fcp > 3000) score -= 15;
      else if (metrics.fcp > 1800) score -= 8;
      
      // TTFB scoring
      if (ttfb > 800) score -= 5;

      setMetrics(prev => ({ ...prev, score: Math.max(0, score) }));
    };

    setTimeout(() => {
      generateRecommendations();
      calculateScore();
    }, 3000);

    return () => perfObserver.disconnect();
  }, [metrics.lcp, metrics.fid, metrics.cls, metrics.fcp]);

  // Only show in development
  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 50) return 'text-amber-600';
    return 'text-red-600';
  };

  const getMetricColor = (metric: string, value: number) => {
    switch (metric) {
      case 'lcp':
        return value <= 2500 ? 'text-green-600' : value <= 4000 ? 'text-amber-600' : 'text-red-600';
      case 'fid':
        return value <= 100 ? 'text-green-600' : value <= 300 ? 'text-amber-600' : 'text-red-600';
      case 'cls':
        return value <= 0.1 ? 'text-green-600' : value <= 0.25 ? 'text-amber-600' : 'text-red-600';
      case 'fcp':
        return value <= 1800 ? 'text-green-600' : value <= 3000 ? 'text-amber-600' : 'text-red-600';
      case 'ttfb':
        return value <= 800 ? 'text-green-600' : 'text-amber-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="fixed bottom-4 left-4 bg-white border border-gray-300 p-4 rounded-lg shadow-lg text-xs max-w-sm z-50 max-h-96 overflow-y-auto">
      <h3 className="font-bold mb-3 text-gray-900">PageSpeed Insights</h3>
      
      {/* Performance Score */}
      <div className="mb-4 p-3 bg-gray-50 rounded">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold">Performance Score</span>
          <span className={`font-bold text-xl ${getScoreColor(metrics.score)}`}>
            {metrics.score}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full ${
              metrics.score >= 90 ? 'bg-green-500' : 
              metrics.score >= 50 ? 'bg-amber-500' : 
              'bg-red-500'
            }`}
            style={{ width: `${metrics.score}%` }}
          />
        </div>
      </div>

      {/* Core Web Vitals */}
      <div className="space-y-2 mb-4">
        <h4 className="font-semibold text-gray-800">Core Web Vitals</h4>
        
        <div className="flex justify-between">
          <span>LCP:</span>
          <span className={getMetricColor('lcp', metrics.lcp)}>
            {metrics.lcp.toFixed(0)}ms
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>FID:</span>
          <span className={getMetricColor('fid', metrics.fid)}>
            {metrics.fid.toFixed(0)}ms
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>CLS:</span>
          <span className={getMetricColor('cls', metrics.cls)}>
            {metrics.cls.toFixed(3)}
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>FCP:</span>
          <span className={getMetricColor('fcp', metrics.fcp)}>
            {metrics.fcp.toFixed(0)}ms
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>TTFB:</span>
          <span className={getMetricColor('ttfb', metrics.ttfb)}>
            {metrics.ttfb.toFixed(0)}ms
          </span>
        </div>
      </div>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold text-gray-800 mb-2">Recommendations</h4>
          <div className="space-y-2">
            {recommendations.slice(0, 4).map((rec, index) => (
              <div key={index} className="text-xs p-2 bg-blue-50 rounded border-l-2 border-blue-400">
                {rec}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="mt-4 pt-3 border-t border-gray-200">
        <div className="text-xs text-gray-600 space-y-1">
          <div>• Images: {document.querySelectorAll('img').length}</div>
          <div>• Scripts: {document.querySelectorAll('script').length}</div>
          <div>• Stylesheets: {document.querySelectorAll('link[rel="stylesheet"]').length}</div>
        </div>
      </div>
    </div>
  );
}

// Hook for tracking Core Web Vitals and sending to analytics
export function useWebVitalsTracking() {
  useEffect(() => {
    const vitals = {
      lcp: 0,
      fid: 0,
      cls: 0
    };

    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        switch (entry.entryType) {
          case 'largest-contentful-paint':
            vitals.lcp = entry.startTime;
            break;
          case 'first-input':
            const fidEntry = entry as any;
            vitals.fid = fidEntry.processingStart - entry.startTime;
            break;
          case 'layout-shift':
            const clsEntry = entry as any;
            if (!clsEntry.hadRecentInput) {
              vitals.cls += clsEntry.value;
            }
            break;
        }
      }
    });

    try {
      observer.observe({
        entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift']
      });
    } catch (e) {
      console.warn('Performance Observer not supported');
    }

    // Send to analytics after page interaction
    const sendVitals = () => {
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'web_vitals', {
          custom_map: { metric_id: 'dimension1' },
          lcp: Math.round(vitals.lcp),
          fid: Math.round(vitals.fid),
          cls: Math.round(vitals.cls * 1000) / 1000
        });
      }
    };

    // Send vitals when user is about to leave
    window.addEventListener('beforeunload', sendVitals);

    return () => {
      observer.disconnect();
      window.removeEventListener('beforeunload', sendVitals);
    };
  }, []);
}
