import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  structuredData?: any;
  noIndex?: boolean;
}

export default function SEOHead({
  title = "TicketScoutie - Your Gateway to Football Matches",
  description = "Smart football ticket monitoring for Premier League, Champions League & more. Get instant alerts when tickets are available.",
  keywords = ["football tickets", "Premier League tickets", "Champions League tickets", "ticket alerts", "match tickets"],
  canonicalUrl,
  ogImage = "https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png",
  structuredData,
  noIndex = false
}: SEOHeadProps) {
  
  useEffect(() => {
    // Update document title
    document.title = title;
    
    // Update meta description
    updateMetaTag('name', 'description', description);
    updateMetaTag('name', 'keywords', keywords.join(', '));
    
    // Update Open Graph tags
    updateMetaTag('property', 'og:title', title);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:image', ogImage);
    
    // Update Twitter tags
    updateMetaTag('name', 'twitter:title', title);
    updateMetaTag('name', 'twitter:description', description);
    updateMetaTag('name', 'twitter:image', ogImage);
    
    // Update robots meta tag
    updateMetaTag('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    
    // Update canonical URL
    if (canonicalUrl) {
      updateLinkTag('canonical', canonicalUrl);
    }
    
    // Update Open Graph URL
    if (canonicalUrl) {
      updateMetaTag('property', 'og:url', canonicalUrl);
    }
    
    // Add structured data
    if (structuredData) {
      addStructuredData(structuredData);
    }
    
    return () => {
      // Cleanup structured data when component unmounts
      if (structuredData) {
        removeStructuredData();
      }
    };
  }, [title, description, keywords, canonicalUrl, ogImage, structuredData, noIndex]);

  const updateMetaTag = (attribute: string, value: string, content: string) => {
    let element = document.querySelector(`meta[${attribute}="${value}"]`);
    
    if (element) {
      element.setAttribute('content', content);
    } else {
      element = document.createElement('meta');
      element.setAttribute(attribute, value);
      element.setAttribute('content', content);
      document.head.appendChild(element);
    }
  };

  const updateLinkTag = (rel: string, href: string) => {
    let element = document.querySelector(`link[rel="${rel}"]`);
    
    if (element) {
      element.setAttribute('href', href);
    } else {
      element = document.createElement('link');
      element.setAttribute('rel', rel);
      element.setAttribute('href', href);
      document.head.appendChild(element);
    }
  };

  const addStructuredData = (data: any) => {
    removeStructuredData();
    
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'structured-data';
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  };

  const removeStructuredData = () => {
    const existing = document.getElementById('structured-data');
    if (existing) {
      existing.remove();
    }
  };

  return null; // This component doesn't render anything visible
}

// Hook for dynamic SEO updates
export function useSEO({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage,
  structuredData,
  noIndex
}: SEOHeadProps) {
  useEffect(() => {
    if (title) document.title = title;
    
    if (description) {
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      }
    }
    
    if (canonicalUrl) {
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.setAttribute('href', canonicalUrl);
      }
    }
    
    if (structuredData) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'dynamic-structured-data';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
      
      return () => {
        const existing = document.getElementById('dynamic-structured-data');
        if (existing) existing.remove();
      };
    }
  }, [title, description, keywords, canonicalUrl, ogImage, structuredData, noIndex]);
}

// Breadcrumb component with structured data
interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  useEffect(() => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": items.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "item": item.url
      }))
    };
    
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'breadcrumb-structured-data';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
    
    return () => {
      const existing = document.getElementById('breadcrumb-structured-data');
      if (existing) existing.remove();
    };
  }, [items]);

  return (
    <nav className={`text-sm ${className}`} aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && <span className="mx-2 text-grey-400">/</span>}
            {index === items.length - 1 ? (
              <span className="text-grey-600 font-medium">{item.name}</span>
            ) : (
              <a 
                href={item.url} 
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                {item.name}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
