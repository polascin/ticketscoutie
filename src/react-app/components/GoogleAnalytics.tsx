import React, { useEffect } from 'react';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

interface GoogleAnalyticsProps {
  trackingId: string;
}

const GoogleAnalytics: React.FC<GoogleAnalyticsProps> = ({ trackingId }) => {
  useEffect(() => {
    // Check if Google Analytics is available (loaded by ConsentManager)
    if (typeof window.gtag === 'function') {
      // Track page view
      window.gtag('config', trackingId, {
        page_path: window.location.pathname + window.location.search,
        anonymize_ip: true,
        respect_dnt: true,
        allow_google_signals: false,
        cookie_flags: 'secure;samesite=strict'
      });
    }
  }, [trackingId]);

  return null;
};

// Analytics event tracking functions
export const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      ...parameters,
      anonymize_ip: true
    });
  }
};

export const trackPageView = (path: string, title?: string) => {
  if (typeof window.gtag === 'function') {
    window.gtag('config', 'G-DRG9NWX9GE', {
      page_path: path,
      page_title: title,
      anonymize_ip: true,
      respect_dnt: true,
      allow_google_signals: false,
      cookie_flags: 'secure;samesite=strict'
    });
  }
};

export const trackUserAction = (action: string, category: string, label?: string, value?: number) => {
  trackEvent(action, {
    event_category: category,
    event_label: label,
    value: value
  });
};

// Common tracking events for TicketScoutie
export const trackMatchSearch = (searchQuery: string, resultsCount: number) => {
  trackEvent('match_search', {
    search_term: searchQuery,
    results_count: resultsCount,
    event_category: 'search'
  });
};

export const trackAlertCreated = (teamName: string, alertType: string) => {
  trackEvent('alert_created', {
    team_name: teamName,
    alert_type: alertType,
    event_category: 'alerts'
  });
};

export const trackTicketClick = (matchId: string, platform: string, ticketPrice?: number) => {
  trackEvent('ticket_click', {
    match_id: matchId,
    platform: platform,
    ticket_price: ticketPrice,
    event_category: 'tickets'
  });
};

export const trackUserRegistration = (method: string) => {
  trackEvent('sign_up', {
    method: method,
    event_category: 'authentication'
  });
};

export const trackUserLogin = (method: string) => {
  trackEvent('login', {
    method: method,
    event_category: 'authentication'
  });
};

export const trackPlanUpgrade = (fromPlan: string, toPlan: string, price: number) => {
  trackEvent('purchase', {
    transaction_id: `plan_upgrade_${Date.now()}`,
    value: price,
    currency: 'GBP',
    items: [{
      item_id: toPlan,
      item_name: `${toPlan} Plan`,
      item_category: 'subscription',
      quantity: 1,
      price: price
    }],
    previous_plan: fromPlan,
    event_category: 'ecommerce'
  });
};

export default GoogleAnalytics;
