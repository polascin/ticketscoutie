// TicketScoutie Service Worker
const CACHE_NAME = 'ticketscoutie-v1.0.0';
const urlsToCache = [
  '/',
  '/dashboard',
  '/pricing',
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap',
  'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png',
  'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-favicon.png'
];

// Install event - cache resources
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log('TicketScoutie cache opened');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Return cached version or fetch from network
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Background sync for offline ticket alerts
self.addEventListener('sync', function(event) {
  if (event.tag === 'background-sync-alerts') {
    event.waitUntil(
      // Sync ticket alerts when connection is restored
      console.log('Background sync: Checking for new ticket alerts')
    );
  }
});

// Push notifications for ticket alerts
self.addEventListener('push', function(event) {
  const options = {
    body: event.data ? event.data.text() : 'New ticket alert available!',
    icon: 'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-favicon.png',
    badge: 'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-favicon.png',
    tag: 'ticket-alert',
    requireInteraction: true,
    actions: [
      {
        action: 'view',
        title: 'View Details',
        icon: 'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-favicon.png'
      },
      {
        action: 'dismiss',
        title: 'Dismiss',
        icon: 'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-favicon.png'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('TicketScoutie Alert', options)
  );
});

// Handle notification clicks
self.addEventListener('notificationclick', function(event) {
  event.notification.close();

  if (event.action === 'view') {
    event.waitUntil(
      clients.openWindow('/dashboard')
    );
  }
});
