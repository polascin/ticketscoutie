// SEO utilities and structured data generation

export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  ogImage?: string;
  structuredData?: any;
  alternateUrls?: { [key: string]: string };
}

export const generateMatchStructuredData = (match: any, _teams: any[], leagues: any[]) => {
  const league = leagues.find(l => l.id === match.league_id);
  
  return {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    "name": `${match.home_team_name} vs ${match.away_team_name}`,
    "description": `${league?.name || 'Football'} match between ${match.home_team_name} and ${match.away_team_name}`,
    "startDate": match.match_date,
    "location": {
      "@type": "Place",
      "name": match.venue || "TBD"
    },
    "competitor": [
      {
        "@type": "SportsTeam",
        "name": match.home_team_name,
        "sport": "Football"
      },
      {
        "@type": "SportsTeam", 
        "name": match.away_team_name,
        "sport": "Football"
      }
    ],
    "organizer": {
      "@type": "SportsOrganization",
      "name": league?.name || "Football League"
    },
    "offers": match.ticket_url ? {
      "@type": "Offer",
      "url": match.ticket_url,
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": match.official_platform || "Official Ticket Seller"
      }
    } : undefined,
    "eventStatus": "https://schema.org/EventScheduled"
  };
};

export const generateOrganizationStructuredData = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "TicketScoutie",
    "alternateName": "TicketScoutie.org",
    "url": "https://ticketscoutie.org",
    "logo": "https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png",
    "description": "Your gateway to football tickets. Discover official ticket sources for UK and European league matches with intelligent monitoring and alerts.",
    "sameAs": [
      "https://twitter.com/ticketscoutie",
      "https://facebook.com/ticketscoutie", 
      "https://linkedin.com/company/ticketscoutie"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+44-20-7123-4567",
      "contactType": "customer service",
      "email": "support@ticketscoutie.com",
      "availableLanguage": "English"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Football Lane",
      "addressLocality": "London",
      "addressCountry": "GB",
      "postalCode": "SW1A 1AA"
    },
    "foundingDate": "2025",
    "numberOfEmployees": "10-50",
    "industry": "Sports Technology"
  };
};

export const generateWebsiteStructuredData = () => {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "TicketScoutie",
    "url": "https://ticketscout.org",
    "description": "Football ticket monitoring and alert service for UK and European leagues",
    "publisher": {
      "@type": "Organization",
      "name": "TicketScoutie Ltd"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://ticketscout.org/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    },
    "mainEntity": {
      "@type": "Service",
      "name": "Football Ticket Monitoring",
      "description": "Automated monitoring and alerts for football match tickets across multiple platforms",
      "provider": {
        "@type": "Organization",
        "name": "TicketScoutie"
      },
      "serviceType": "Sports Technology",
      "areaServed": ["United Kingdom", "Europe"],
      "audience": {
        "@type": "Audience",
        "audienceType": "Football Fans"
      }
    }
  };
};

export const generateServiceStructuredData = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Football Ticket Monitoring Service",
    "description": "Professional ticket monitoring and automated purchasing service for football matches across UK and European leagues",
    "provider": {
      "@type": "Organization",
      "name": "TicketScoutie",
      "url": "https://ticketscout.org"
    },
    "serviceType": "Ticket Monitoring",
    "category": "Sports Technology",
    "areaServed": [
      {
        "@type": "Country",
        "name": "United Kingdom"
      },
      {
        "@type": "Place", 
        "name": "Europe"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "TicketScoutie Plans",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Basic Plan",
            "description": "3 match alerts per month with email notifications"
          },
          "price": "9.99",
          "priceCurrency": "GBP",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": 9.99,
            "priceCurrency": "GBP",
            "billingDuration": "P1M"
          }
        },
        {
          "@type": "Offer", 
          "itemOffered": {
            "@type": "Service",
            "name": "Pro Plan",
            "description": "Unlimited alerts, SMS notifications, automated purchasing"
          },
          "price": "39.99",
          "priceCurrency": "GBP",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": 39.99,
            "priceCurrency": "GBP", 
            "billingDuration": "P1M"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Premium Plan",
            "description": "Professional agent features with multi-client management"
          },
          "price": "199.99",
          "priceCurrency": "GBP",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": 199.99,
            "priceCurrency": "GBP",
            "billingDuration": "P1M"
          }
        }
      ]
    },
    "audience": {
      "@type": "Audience",
      "audienceType": "Football Fans",
      "geographicArea": ["United Kingdom", "Europe"]
    }
  };
};

export const generateBreadcrumbStructuredData = (breadcrumbs: Array<{ name: string; url: string }>) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.name,
      "item": crumb.url
    }))
  };
};

export const generateFAQStructuredData = (faqs: Array<{ question: string; answer: string }>) => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
};

export const generateLeagueStructuredData = (league: any, teams: any[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    "name": league.name,
    "sport": "Football",
    "location": {
      "@type": "Country",
      "name": league.country
    },
    "member": teams.map(team => ({
      "@type": "SportsTeam",
      "name": team.name,
      "sport": "Football",
      "homeLocation": {
        "@type": "Place",
        "name": team.city
      }
    }))
  };
};

export const generateTeamStructuredData = (team: any, league?: any) => {
  return {
    "@context": "https://schema.org",
    "@type": "SportsTeam",
    "name": team.name,
    "sport": "Football",
    "homeLocation": {
      "@type": "Place",
      "name": team.city,
      "containedInPlace": team.stadium ? {
        "@type": "Stadium",
        "name": team.stadium
      } : undefined
    },
    "memberOf": league ? {
      "@type": "SportsOrganization",
      "name": league.name
    } : undefined,
    "logo": team.logo_url,
    "url": `https://ticketscout.org/teams/${team.id}`
  };
};

// SEO helper functions
export const generateMetaTags = (seoData: SEOData) => {
  const tags = [
    // Basic meta tags
    { name: 'description', content: seoData.description },
    { name: 'keywords', content: seoData.keywords.join(', ') },
    { name: 'author', content: 'TicketScout' },
    { name: 'robots', content: 'index, follow' },
    
    // Open Graph
    { property: 'og:title', content: seoData.title },
    { property: 'og:description', content: seoData.description },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: seoData.canonicalUrl },
    { property: 'og:site_name', content: 'TicketScout' },
    { property: 'og:locale', content: 'en_GB' },
    
    // Twitter Card
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@ticketscout' },
    { name: 'twitter:title', content: seoData.title },
    { name: 'twitter:description', content: seoData.description },
    
    // Additional SEO tags
    { name: 'theme-color', content: '#059669' },
    { name: 'msapplication-TileColor', content: '#059669' },
    { name: 'apple-mobile-web-app-capable', content: 'yes' },
    { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
    { name: 'apple-mobile-web-app-title', content: 'TicketScout' },
    
    // Geo tags for local SEO
    { name: 'geo.region', content: 'GB' },
    { name: 'geo.placename', content: 'London' },
    { name: 'geo.position', content: '51.5074;-0.1278' },
    { name: 'ICBM', content: '51.5074, -0.1278' }
  ];

  if (seoData.ogImage) {
    tags.push(
      { property: 'og:image', content: seoData.ogImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: seoData.title },
      { name: 'twitter:image', content: seoData.ogImage }
    );
  }

  return tags;
};

export const generateSitemap = (matches: any[], teams: any[], leagues: any[]) => {
  const baseUrl = 'https://ticketscoutie.org';
  const currentDate = new Date().toISOString().split('T')[0];
  
  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
  
  <!-- Main pages -->
  <url>
    <loc>${baseUrl}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/pricing</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/matches</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>hourly</changefreq>
    <priority>0.9</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/leagues</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/teams</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  
  <!-- Legal pages -->
  <url>
    <loc>${baseUrl}/terms</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/privacy</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/disclaimer</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>`;

  // Add league pages
  leagues.forEach(league => {
    sitemap += `
  <url>
    <loc>${baseUrl}/leagues/${league.id}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`;
  });

  // Add team pages
  teams.forEach(team => {
    sitemap += `
  <url>
    <loc>${baseUrl}/teams/${team.id}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>`;
    
    if (team.logo_url) {
      sitemap += `
    <image:image>
      <image:loc>${team.logo_url}</image:loc>
      <image:title>${team.name} Logo</image:title>
      <image:caption>Official logo of ${team.name}</image:caption>
    </image:image>`;
    }
    
    sitemap += `
  </url>`;
  });

  // Add upcoming matches
  matches.filter(match => new Date(match.match_date) > new Date()).forEach(match => {
    const matchDate = new Date(match.match_date).toISOString().split('T')[0];
    sitemap += `
  <url>
    <loc>${baseUrl}/matches/${match.id}</loc>
    <lastmod>${matchDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
    <news:news>
      <news:publication>
        <news:name>TicketScout</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${match.match_date}</news:publication_date>
      <news:title>${match.home_team_name} vs ${match.away_team_name}</news:title>
    </news:news>
  </url>`;
  });

  sitemap += `
</urlset>`;

  return sitemap;
};

export const generateRobotsTxt = () => {
  return `User-agent: *
Allow: /

# Sitemap
Sitemap: https://ticketscoutie.org/sitemap.xml

# Crawl-delay for respectful crawling
Crawl-delay: 1

# Block admin and private areas
Disallow: /admin/
Disallow: /dashboard/
Disallow: /profile/
Disallow: /api/
Disallow: /auth/

# Block duplicate content
Disallow: /*?*
Disallow: /*&*

# Allow important discovery paths
Allow: /matches/
Allow: /teams/
Allow: /leagues/
Allow: /pricing/
Allow: /terms/
Allow: /privacy/

# Block temporary/test content
Disallow: /test/
Disallow: /staging/
Disallow: /_/

# Additional crawlers
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Slurp
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: Twitterbot
Allow: /`;
};

export const getCanonicalUrl = (path: string) => {
  const baseUrl = 'https://ticketscoutie.org';
  const cleanPath = path.replace(/\/$/, '') || '/';
  return `${baseUrl}${cleanPath}`;
};

export const generateHrefLangTags = (currentPath: string) => {
  const baseUrl = 'https://ticketscoutie.org';
  return [
    { rel: 'alternate', hreflang: 'en', href: `${baseUrl}${currentPath}` },
    { rel: 'alternate', hreflang: 'en-GB', href: `${baseUrl}${currentPath}` },
    { rel: 'alternate', hreflang: 'x-default', href: `${baseUrl}${currentPath}` }
  ];
};
