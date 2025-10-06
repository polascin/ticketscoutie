// Sitemap generation for TicketScoutie
export async function generateSitemap(env: any): Promise<Response> {
  const baseUrl = 'https://ticketscoutie.mocha.app';
  const currentDate = new Date().toISOString();

  // Static pages with their priorities and change frequencies
  const staticPages = [
    { 
      url: '', 
      lastmod: currentDate, 
      changefreq: 'daily', 
      priority: '1.0',
      title: 'Home - Smart Football Ticket Monitoring'
    },
    { 
      url: '/register', 
      lastmod: currentDate, 
      changefreq: 'monthly', 
      priority: '0.8',
      title: 'Join TicketScoutie - Create Account'
    },
    { 
      url: '/login', 
      lastmod: currentDate, 
      changefreq: 'monthly', 
      priority: '0.7',
      title: 'Sign In - TicketScoutie'
    },
    { 
      url: '/pricing', 
      lastmod: currentDate, 
      changefreq: 'weekly', 
      priority: '0.9',
      title: 'Pricing Plans - TicketScoutie'
    },
    { 
      url: '/dashboard', 
      lastmod: currentDate, 
      changefreq: 'daily', 
      priority: '0.8',
      title: 'Dashboard - TicketScoutie'
    },
    { 
      url: '/terms-of-service', 
      lastmod: currentDate, 
      changefreq: 'yearly', 
      priority: '0.3',
      title: 'Terms of Service'
    },
    { 
      url: '/privacy-policy', 
      lastmod: currentDate, 
      changefreq: 'yearly', 
      priority: '0.3',
      title: 'Privacy Policy'
    },
    { 
      url: '/cookie-policy', 
      lastmod: currentDate, 
      changefreq: 'yearly', 
      priority: '0.3',
      title: 'Cookie Policy'
    },
    { 
      url: '/disclaimer', 
      lastmod: currentDate, 
      changefreq: 'yearly', 
      priority: '0.3',
      title: 'Disclaimer'
    },
    { 
      url: '/acceptable-use-policy', 
      lastmod: currentDate, 
      changefreq: 'yearly', 
      priority: '0.3',
      title: 'Acceptable Use Policy'
    },
    { 
      url: '/data-processing-agreement', 
      lastmod: currentDate, 
      changefreq: 'yearly', 
      priority: '0.3',
      title: 'Data Processing Agreement'
    },
    { 
      url: '/gdpr-compliance', 
      lastmod: currentDate, 
      changefreq: 'yearly', 
      priority: '0.3',
      title: 'GDPR Compliance'
    },
    { 
      url: '/legal-notices', 
      lastmod: currentDate, 
      changefreq: 'yearly', 
      priority: '0.3',
      title: 'Legal Notices'
    }
  ];

  try {
    // Fetch dynamic content from database
    const [leaguesResult, teamsResult, matchesResult] = await Promise.allSettled([
      env.DB.prepare('SELECT id, name, country, updated_at FROM leagues WHERE is_active = 1 ORDER BY name').all(),
      env.DB.prepare('SELECT id, name, league_id, updated_at FROM teams WHERE is_active = 1 ORDER BY name').all(),
      env.DB.prepare(`
        SELECT id, home_team_id, away_team_id, match_date, updated_at 
        FROM matches 
        WHERE match_date > datetime('now') 
        ORDER BY match_date ASC 
        LIMIT 500
      `).all()
    ]);

    const leagues = leaguesResult.status === 'fulfilled' ? leaguesResult.value.results : [];
    const teams = teamsResult.status === 'fulfilled' ? teamsResult.value.results : [];
    const matches = matchesResult.status === 'fulfilled' ? matchesResult.value.results : [];

    // Generate XML sitemap
    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" 
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`;

    // Add static pages
    for (const page of staticPages) {
      sitemap += `
  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
    <mobile:mobile/>
  </url>`;
    }

    // Add league pages (if we had them)
    for (const league of leagues) {
      const lastmod = league.updated_at || currentDate;
      sitemap += `
  <url>
    <loc>${baseUrl}/leagues/${encodeURIComponent(league.name.toLowerCase().replace(/\s+/g, '-'))}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
    <mobile:mobile/>
  </url>`;
    }

    // Add team pages (if we had them)
    for (const team of teams) {
      const lastmod = team.updated_at || currentDate;
      sitemap += `
  <url>
    <loc>${baseUrl}/teams/${encodeURIComponent(team.name.toLowerCase().replace(/\s+/g, '-'))}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
    <mobile:mobile/>
  </url>`;
    }

    // Add match pages (if we had them) - limit to featured matches
    for (const match of matches.slice(0, 100)) {
      const lastmod = match.updated_at || currentDate;
      const matchDate = new Date(match.match_date);
      const priority = matchDate.getTime() - Date.now() < 7 * 24 * 60 * 60 * 1000 ? '0.8' : '0.5'; // Higher priority for matches within a week
      
      sitemap += `
  <url>
    <loc>${baseUrl}/matches/${match.id}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${priority}</priority>
    <mobile:mobile/>
  </url>`;
    }

    sitemap += '\n</urlset>';

    return new Response(sitemap, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
        'X-Robots-Tag': 'noindex' // Don't index the sitemap itself
      }
    });

  } catch (error) {
    console.error('Error generating sitemap:', error);
    
    // Fallback sitemap with just static pages
    let fallbackSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;
    
    for (const page of staticPages) {
      fallbackSitemap += `
  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
    }
    
    fallbackSitemap += '\n</urlset>';
    
    return new Response(fallbackSitemap, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=300' // Cache for 5 minutes on error
      }
    });
  }
}

// Generate robots.txt
export function generateRobotsTxt(): Response {
  const baseUrl = 'https://ticketscoutie.mocha.app';
  
  const robotsTxt = `# TicketScoutie Robots.txt
# Smart Football Ticket Monitoring Platform

User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /_worker/
Disallow: /dashboard/
Disallow: /profile/
Disallow: /auth-callback/
Disallow: /email-verification/
Disallow: /payment-success/
Disallow: /payment-failure/

# Allow important SEO assets
Allow: /site.webmanifest
Allow: /sw.js
Allow: /*.png
Allow: /*.jpg
Allow: /*.jpeg
Allow: /*.webp
Allow: /*.svg
Allow: /*.css
Allow: /*.js

# Specific bot instructions
User-agent: Googlebot
Allow: /
Crawl-delay: 1

User-agent: Bingbot
Allow: /
Crawl-delay: 2

User-agent: facebookexternalhit
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: LinkedInBot
Allow: /

# Block aggressive crawlers
User-agent: AhrefsBot
Disallow: /

User-agent: SemrushBot
Disallow: /

User-agent: MJ12bot
Disallow: /

# Sitemap location
Sitemap: ${baseUrl}/sitemap.xml

# Additional sitemaps (for future use)
# Sitemap: ${baseUrl}/sitemap-matches.xml
# Sitemap: ${baseUrl}/sitemap-leagues.xml
# Sitemap: ${baseUrl}/sitemap-teams.xml
`;

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400' // Cache for 24 hours
    }
  });
}

// Generate structured data for matches
export function generateMatchSchema(match: any, homeTeam: any, awayTeam: any, league: any) {
  const baseUrl = 'https://ticketscoutie.mocha.app';
  
  return {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    "name": `${homeTeam.name} vs ${awayTeam.name}`,
    "description": `${league.name} football match between ${homeTeam.name} and ${awayTeam.name}`,
    "url": `${baseUrl}/matches/${match.id}`,
    "startDate": match.match_date,
    "eventStatus": "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": match.venue || `${homeTeam.name} Stadium`,
      "address": {
        "@type": "PostalAddress",
        "addressCountry": league.country || "GB"
      }
    },
    "competitor": [
      {
        "@type": "SportsTeam",
        "name": homeTeam.name,
        "logo": homeTeam.logo_url,
        "@id": `${baseUrl}/teams/${homeTeam.name.toLowerCase().replace(/\s+/g, '-')}`
      },
      {
        "@type": "SportsTeam", 
        "name": awayTeam.name,
        "logo": awayTeam.logo_url,
        "@id": `${baseUrl}/teams/${awayTeam.name.toLowerCase().replace(/\s+/g, '-')}`
      }
    ],
    "sport": "Football",
    "organizer": {
      "@type": "SportsOrganization",
      "name": league.name,
      "logo": league.logo_url
    },
    "offers": match.ticket_url ? {
      "@type": "Offer",
      "url": match.ticket_url,
      "availability": "https://schema.org/InStock",
      "validFrom": new Date().toISOString(),
      "validThrough": match.match_date,
      "priceCurrency": "GBP",
      "category": "Sports Ticket"
    } : undefined,
    "potentialAction": {
      "@type": "BuyAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${baseUrl}/matches/${match.id}`,
        "actionPlatform": [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform"
        ]
      }
    }
  };
}

// Generate FAQs structured data
export function generateFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is TicketScoutie?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "TicketScoutie is a smart football ticket monitoring service that tracks ticket availability across multiple platforms for Premier League, Champions League, and other European matches. We provide instant alerts when tickets become available."
        }
      },
      {
        "@type": "Question",
        "name": "Which platforms do you monitor?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We monitor 16+ official ticket platforms including Ticketmaster, UEFA's official portal, club stores, and authorized resellers across the UK and Europe."
        }
      },
      {
        "@type": "Question",
        "name": "How fast are the alerts?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our alerts are typically sent within 30-60 seconds of tickets becoming available. We use real-time monitoring technology to ensure you're among the first to know."
        }
      },
      {
        "@type": "Question",
        "name": "What leagues do you cover?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We cover Premier League, Champions League, Europa League, Championship, League One, League Two, and major European leagues including La Liga, Serie A, and Bundesliga."
        }
      },
      {
        "@type": "Question",
        "name": "Is TicketScoutie free?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer a free plan with basic alerts, and premium plans starting from £9.99/month that include advanced features like price tracking and automated purchasing."
        }
      }
    ]
  };
}

// Generate breadcrumb structured data
export function generateBreadcrumbSchema(items: Array<{name: string, url: string}>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}
