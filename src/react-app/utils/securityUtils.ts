// Security utilities for the frontend application

// Input sanitization
export function sanitizeInput(input: string): string {
  if (typeof input !== 'string') return '';
  
  return input
    .replace(/[<>\"'&]/g, (match) => {
      const entityMap: { [key: string]: string } = {
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        '&': '&amp;'
      };
      return entityMap[match];
    })
    .trim();
}

// Email validation with comprehensive regex
export function validateEmail(email: string): boolean {
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return emailRegex.test(email) && email.length <= 254;
}

// Phone number validation (UK and international)
export function validatePhoneNumber(phone: string): boolean {
  // Remove all non-digits
  const cleaned = phone.replace(/\D/g, '');
  
  // UK numbers: 10-11 digits
  // International: 7-15 digits with + prefix
  if (phone.startsWith('+')) {
    return cleaned.length >= 7 && cleaned.length <= 15;
  }
  
  // UK format
  return cleaned.length >= 10 && cleaned.length <= 11;
}

// Password strength validation
export interface PasswordStrength {
  score: number;
  isValid: boolean;
  feedback: string[];
}

export function validatePasswordStrength(password: string): PasswordStrength {
  const feedback: string[] = [];
  let score = 0;
  
  // Length check
  if (password.length >= 8) {
    score += 1;
  } else {
    feedback.push('Password must be at least 8 characters long');
  }
  
  // Complexity checks
  if (/[a-z]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Include at least one lowercase letter');
  }
  
  if (/[A-Z]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Include at least one uppercase letter');
  }
  
  if (/\d/.test(password)) {
    score += 1;
  } else {
    feedback.push('Include at least one number');
  }
  
  if (/[^a-zA-Z0-9]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Include at least one special character');
  }
  
  // Common passwords check
  const commonPasswords = [
    'password', '123456', '123456789', 'qwerty', 'abc123', 
    'password123', 'admin', 'letmein', 'welcome', 'monkey'
  ];
  
  if (commonPasswords.includes(password.toLowerCase())) {
    score = 0;
    feedback.push('This password is too common');
  }
  
  return {
    score,
    isValid: score >= 4,
    feedback
  };
}

// Rate limiting for form submissions
class RateLimiter {
  private attempts: Map<string, number[]> = new Map();
  
  isAllowed(key: string, maxAttempts: number = 5, windowMs: number = 300000): boolean {
    const now = Date.now();
    const windowStart = now - windowMs;
    
    if (!this.attempts.has(key)) {
      this.attempts.set(key, []);
    }
    
    const attempts = this.attempts.get(key)!;
    
    // Remove old attempts outside the window
    const validAttempts = attempts.filter(time => time > windowStart);
    this.attempts.set(key, validAttempts);
    
    // Check if under limit
    if (validAttempts.length < maxAttempts) {
      validAttempts.push(now);
      this.attempts.set(key, validAttempts);
      return true;
    }
    
    return false;
  }
  
  getRemainingTime(key: string, windowMs: number = 300000): number {
    const attempts = this.attempts.get(key) || [];
    if (attempts.length === 0) return 0;
    
    const oldestAttempt = Math.min(...attempts);
    const timeUntilReset = (oldestAttempt + windowMs) - Date.now();
    
    return Math.max(0, timeUntilReset);
  }
}

export const formRateLimiter = new RateLimiter();

// Content Security Policy helper
export function generateCSPNonce(): string {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

// Secure local storage wrapper
export class SecureStorage {
  private static prefix = 'ticketscoutie_';
  
  static setItem(key: string, value: any, encrypt: boolean = false): void {
    try {
      const serialized = JSON.stringify(value);
      const fullKey = this.prefix + key;
      
      if (encrypt) {
        // In a real implementation, you would use a proper encryption library
        // For now, we'll use base64 encoding as a basic obfuscation
        const encoded = btoa(serialized);
        localStorage.setItem(fullKey, encoded);
      } else {
        localStorage.setItem(fullKey, serialized);
      }
    } catch (error) {
      console.error('Failed to store item securely:', error);
    }
  }
  
  static getItem(key: string, encrypted: boolean = false): any {
    try {
      const fullKey = this.prefix + key;
      const stored = localStorage.getItem(fullKey);
      
      if (!stored) return null;
      
      if (encrypted) {
        const decoded = atob(stored);
        return JSON.parse(decoded);
      } else {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to retrieve item securely:', error);
      return null;
    }
  }
  
  static removeItem(key: string): void {
    const fullKey = this.prefix + key;
    localStorage.removeItem(fullKey);
  }
  
  static clear(): void {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(this.prefix)) {
        localStorage.removeItem(key);
      }
    });
  }
}

// URL validation
export function validateURL(url: string): boolean {
  try {
    const urlObj = new URL(url);
    return ['http:', 'https:'].includes(urlObj.protocol);
  } catch {
    return false;
  }
}

// XSS protection for dynamic content
export function sanitizeHTML(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  
  // Remove all script tags
  const scripts = doc.querySelectorAll('script');
  scripts.forEach(script => script.remove());
  
  // Remove event handlers
  const allElements = doc.querySelectorAll('*');
  allElements.forEach(element => {
    Array.from(element.attributes).forEach(attr => {
      if (attr.name.startsWith('on')) {
        element.removeAttribute(attr.name);
      }
    });
  });
  
  return doc.body.innerHTML;
}

// CSRF token management
export class CSRFProtection {
  private static token: string | null = null;
  
  static setToken(token: string): void {
    this.token = token;
    SecureStorage.setItem('csrf_token', token, true);
  }
  
  static getToken(): string | null {
    if (!this.token) {
      this.token = SecureStorage.getItem('csrf_token', true);
    }
    return this.token;
  }
  
  static clearToken(): void {
    this.token = null;
    SecureStorage.removeItem('csrf_token');
  }
  
  static getHeaders(): HeadersInit {
    const token = this.getToken();
    return token ? { 'X-CSRF-Token': token } : {};
  }
}

// Secure fetch wrapper
export async function secureFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const secureOptions: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...CSRFProtection.getHeaders(),
      ...options.headers
    },
    credentials: 'same-origin'
  };
  
  // Add request ID for tracking
  const requestId = crypto.randomUUID();
  secureOptions.headers = {
    ...secureOptions.headers,
    'X-Request-ID': requestId
  };
  
  try {
    const response = await fetch(url, secureOptions);
    
    // Check for security headers in response
    const cspHeader = response.headers.get('Content-Security-Policy');
    const frameOptions = response.headers.get('X-Frame-Options');
    
    if (!cspHeader || !frameOptions) {
      console.warn('Response missing security headers');
    }
    
    return response;
  } catch (error) {
    console.error('Secure fetch failed:', error);
    throw error;
  }
}

// Input validation for forms
export function validateFormInput(
  value: string, 
  type: 'email' | 'password' | 'phone' | 'text' | 'url',
  required: boolean = false
): { isValid: boolean; error?: string } {
  
  if (required && !value.trim()) {
    return { isValid: false, error: 'This field is required' };
  }
  
  if (!value.trim() && !required) {
    return { isValid: true };
  }
  
  switch (type) {
    case 'email':
      return validateEmail(value) 
        ? { isValid: true }
        : { isValid: false, error: 'Please enter a valid email address' };
    
    case 'password':
      const strength = validatePasswordStrength(value);
      return strength.isValid 
        ? { isValid: true }
        : { isValid: false, error: strength.feedback.join(', ') };
    
    case 'phone':
      return validatePhoneNumber(value)
        ? { isValid: true }
        : { isValid: false, error: 'Please enter a valid phone number' };
    
    case 'url':
      return validateURL(value)
        ? { isValid: true }
        : { isValid: false, error: 'Please enter a valid URL' };
    
    case 'text':
      // Basic text validation - prevent overly long inputs
      if (value.length > 1000) {
        return { isValid: false, error: 'Text is too long (maximum 1000 characters)' };
      }
      return { isValid: true };
    
    default:
      return { isValid: true };
  }
}

// Prevent clickjacking
export function preventClickjacking(): void {
  if (window.self !== window.top) {
    document.body.style.display = 'none';
    throw new Error('Clickjacking detected');
  }
}

// Initialize security measures
export function initializeSecurity(): void {
  // Prevent clickjacking
  preventClickjacking();
  
  // Disable right-click context menu in production
  if (process.env.NODE_ENV === 'production') {
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });
  }
  
  // Disable F12 and other dev tools shortcuts in production
  if (process.env.NODE_ENV === 'production') {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'F12' || 
          (e.ctrlKey && e.shiftKey && e.key === 'I') ||
          (e.ctrlKey && e.shiftKey && e.key === 'C') ||
          (e.ctrlKey && e.shiftKey && e.key === 'J')) {
        e.preventDefault();
        return false;
      }
    });
  }
  
  // Clear sensitive data on page unload
  window.addEventListener('beforeunload', () => {
    // Clear any sensitive data from memory
    CSRFProtection.clearToken();
  });
}

export default {
  sanitizeInput,
  validateEmail,
  validatePhoneNumber,
  validatePasswordStrength,
  formRateLimiter,
  SecureStorage,
  validateURL,
  sanitizeHTML,
  CSRFProtection,
  secureFetch,
  validateFormInput,
  initializeSecurity
};
