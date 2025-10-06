import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Import performance and accessibility utilities
import { 
  preloadCriticalResources, 
  registerServiceWorker 
} from "./components/PerformanceOptimizer";

// Performance optimizations
preloadCriticalResources();
registerServiceWorker();

// Initialize accessibility features
document.documentElement.lang = 'en-GB';

// Add viewport meta tag if missing
if (!document.querySelector('meta[name="viewport"]')) {
  const viewportMeta = document.createElement('meta');
  viewportMeta.name = 'viewport';
  viewportMeta.content = 'width=device-width, initial-scale=1.0';
  document.head.appendChild(viewportMeta);
}

// Global error reporting setup
function setupErrorReporting() {
  // Report to analytics if available
  const reportError = (error: Error, fatal: boolean = false) => {
    console.error('App error:', error);
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'exception', {
        description: error.message,
        fatal
      });
    }
  };
  
  return { reportError };
}

const container = document.getElementById("root");
if (!container) {
  throw new Error("Root element not found");
}

// Setup error reporting
const { reportError } = setupErrorReporting();

// Add error handling for unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
  const error = new Error(`Unhandled promise rejection: ${event.reason}`);
  reportError(error, false);
});

// Add global error handler
window.addEventListener('error', (event) => {
  const error = event.error || new Error(event.message);
  reportError(error, false);
});

const root = createRoot(container);
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
