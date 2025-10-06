import { useEffect } from 'react';

// Schema markup component for different page types
interface SchemaMarkupProps {
  type: 'organization' | 'website' | 'service' | 'faq' | 'breadcrumb' | 'match' | 'team' | 'league';
  data: any;
  id?: string;
}

export default function SchemaMarkup({ type, data, id = 'schema-markup' }: SchemaMarkupProps) {
  useEffect(() => {
    // Remove existing schema if updating
    const existing = document.getElementById(id);
    if (existing) {
      existing.remove();
    }

    // Generate schema based on type
    let schema;
    
    switch (type) {
      case 'organization':
        schema = generateOrganizationSchema(data);
        break;
      case 'website':
        schema = generateWebsiteSchema(data);
        break;
      case 'service':
        schema = generateServiceSchema(data);
        break;
      case 'faq':
        schema = generateFAQSchema(data);
        break;
      case 'breadcrumb':
        schema = generateBreadcrumbSchema(data);
        break;
      case 'match':
        schema = generateMatchSchema(data);
        break;
      case 'team':
        schema = generateTeamSchema(data);
        break;
      case 'league':
        schema = generateLeagueSchema(data);
        break;
      default:
        console.warn('Unknown schema type:', type);
        return;
    }

    // Inject schema into head
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const element = document.getElementById(id);
      if (element) {
        element.remove();
      }
    };
  }, [type, data, id]);

  return null;
}

// Schema generators
function generateOrganizationSchema(data: any) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "TicketScoutie",
    "alternateName": "TicketScout",
    "url": "https://ticketscoutie.mocha.app",
    "logo": "https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png",
    "description": "Smart football ticket monitoring service for Premier League, Champions League, and European matches. Get instant alerts when tickets become available.",
    "foundingDate": "2024",
    "areaServed": ["GB", "UK", "Europe"],
    "knowsLanguage": ["en", "en-GB"],
    "serviceType": "Sports Ticket Monitoring",
    "sameAs": [
      "https://twitter.com/ticketscoutie",
      "https://facebook.com/ticketscoutie",
      "https://linkedin.com/company/ticketscoutie"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+44-20-7123-4567",
      "contactType": "customer service",
      "availableLanguage": ["English", "en-GB"],
      "areaServed": "GB"
    },
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "GB",
      "addressRegion": "London"
    },
    "priceRange": "£9.99-£199.99",
    ...data
  };
}

function generateWebsiteSchema(data: any) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "TicketScoutie",
    "alternateName": "TicketScout",
    "url": "https://ticketscoutie.mocha.app",
    "description": "Smart football ticket monitoring platform",
    "publisher": {
      "@type": "Organization",
      "name": "TicketScoutie",
      "logo": "https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://ticketscoutie.mocha.app/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    },
    "inLanguage": "en-GB",
    ...data
  };
}

function generateServiceSchema(data: any) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": data.name || "Football Ticket Monitoring Service",
    "description": data.description || "Smart monitoring of football ticket availability across multiple official platforms",
    "provider": {
      "@type": "Organization",
      "name": "TicketScoutie",
      "logo": "https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png"
    },
    "serviceType": "Sports Ticket Monitoring",
    "areaServed": ["GB", "UK", "Europe"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Ticket Monitoring Plans",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Basic Plan"
          },
          "price": "9.99",
          "priceCurrency": "GBP",
          "billingIncrement": "monthly"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Pro Plan"
          },
          "price": "29.99",
          "priceCurrency": "GBP", 
          "billingIncrement": "monthly"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Premium Plan"
          },
          "price": "199.99",
          "priceCurrency": "GBP",
          "billingIncrement": "yearly"
        }
      ]
    },
    "audience": {
      "@type": "Audience",
      "audienceType": "Football fans"
    },
    ...data
  };
}

function generateFAQSchema(data: any) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.questions?.map((q: any) => ({
      "@type": "Question",
      "name": q.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": q.answer
      }
    })) || [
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
}

function generateBreadcrumbSchema(data: any) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": data.items?.map((item: any, index: number) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    })) || []
  };
}

function generateMatchSchema(data: any) {
  return {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    "name": data.name || `${data.homeTeam} vs ${data.awayTeam}`,
    "description": data.description || `${data.league} match between ${data.homeTeam} and ${data.awayTeam}`,
    "startDate": data.startDate,
    "endDate": data.endDate,
    "eventStatus": data.status || "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": data.venue || "TBD",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": data.country || "GB"
      }
    },
    "competitor": [
      {
        "@type": "SportsTeam",
        "name": data.homeTeam,
        "logo": data.homeTeamLogo
      },
      {
        "@type": "SportsTeam",
        "name": data.awayTeam,
        "logo": data.awayTeamLogo
      }
    ],
    "sport": "Football",
    "organizer": {
      "@type": "SportsOrganization",
      "name": data.league
    },
    "offers": data.ticketUrl ? {
      "@type": "Offer",
      "url": data.ticketUrl,
      "availability": "https://schema.org/InStock",
      "priceCurrency": "GBP"
    } : undefined
  };
}

function generateTeamSchema(data: any) {
  return {
    "@context": "https://schema.org",
    "@type": "SportsTeam",
    "name": data.name,
    "logo": data.logo,
    "description": data.description || `Official ${data.name} team page`,
    "sport": "Football",
    "location": {
      "@type": "Place",
      "name": data.stadium || `${data.name} Stadium`,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": data.city,
        "addressCountry": data.country || "GB"
      }
    },
    "memberOf": {
      "@type": "SportsOrganization",
      "name": data.league
    },
    "url": data.website,
    "sameAs": data.socialMedia || []
  };
}

function generateLeagueSchema(data: any) {
  return {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    "name": data.name,
    "logo": data.logo,
    "description": data.description || `${data.name} football league`,
    "sport": "Football",
    "location": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": data.country || "GB"
      }
    },
    "numberOfTeams": data.numberOfTeams,
    "url": data.website,
    "foundingDate": data.foundingDate
  };
}

// Utility functions for common schema patterns
export const SchemaUtils = {
  // Generate product schema for subscription plans
  generateProductSchema: (planData: any) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    "name": planData.name,
    "description": planData.description,
    "brand": {
      "@type": "Brand",
      "name": "TicketScoutie"
    },
    "offers": {
      "@type": "Offer",
      "price": planData.price,
      "priceCurrency": "GBP",
      "availability": "https://schema.org/InStock",
      "validThrough": planData.validThrough,
      "seller": {
        "@type": "Organization",
        "name": "TicketScoutie"
      }
    },
    "category": "Software Service",
    "audience": {
      "@type": "Audience",
      "audienceType": "Football Fans"
    }
  }),

  // Generate review schema
  generateReviewSchema: (reviewData: any) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": reviewData.rating,
      "bestRating": "5"
    },
    "author": {
      "@type": "Person",
      "name": reviewData.authorName
    },
    "reviewBody": reviewData.reviewText,
    "itemReviewed": {
      "@type": "Service",
      "name": "TicketScoutie"
    }
  }),

  // Generate aggregate rating schema
  generateAggregateRatingSchema: (ratingData: any) => ({
    "@context": "https://schema.org",
    "@type": "AggregateRating",
    "ratingValue": ratingData.averageRating,
    "reviewCount": ratingData.reviewCount,
    "bestRating": "5",
    "worstRating": "1"
  })
};
