// Cache utilities for improving server response times

export interface CacheOptions {
  maxAge?: number;
  sMaxAge?: number;
  staleWhileRevalidate?: number;
  mustRevalidate?: boolean;
  noCache?: boolean;
}

export const CachePolicy = {
  // Static content
  STATIC: { maxAge: 86400, sMaxAge: 86400 }, // 24 hours
  
  // SEO/metadata content
  SEO: { maxAge: 3600, sMaxAge: 3600 }, // 1 hour
  
  // Reference data (leagues, teams)
  REFERENCE: { maxAge: 1800, sMaxAge: 1800 }, // 30 minutes
  
  // Match data
  MATCHES: { maxAge: 300, sMaxAge: 300 }, // 5 minutes
  HIGH_DEMAND: { maxAge: 180, sMaxAge: 180 }, // 3 minutes
  
  // Search results
  SEARCH: { maxAge: 60, sMaxAge: 60 }, // 1 minute
  
  // User-specific data
  USER_DATA: { maxAge: 0, noCache: true }, // No cache
  
  // Dynamic/real-time data
  REALTIME: { maxAge: 0, mustRevalidate: true },
  
  // API responses
  API_SHORT: { maxAge: 60, sMaxAge: 60 },
  API_MEDIUM: { maxAge: 300, sMaxAge: 300 },
  API_LONG: { maxAge: 1800, sMaxAge: 1800 }
};

export function setCacheHeaders(response: Response, options: CacheOptions): void {
  if (options.noCache) {
    response.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
    response.headers.set('Pragma', 'no-cache');
    response.headers.set('Expires', '0');
    return;
  }

  const cacheDirectives: string[] = ['public'];

  if (options.maxAge !== undefined) {
    cacheDirectives.push(`max-age=${options.maxAge}`);
  }

  if (options.sMaxAge !== undefined) {
    cacheDirectives.push(`s-maxage=${options.sMaxAge}`);
  }

  if (options.staleWhileRevalidate !== undefined) {
    cacheDirectives.push(`stale-while-revalidate=${options.staleWhileRevalidate}`);
  }

  if (options.mustRevalidate) {
    cacheDirectives.push('must-revalidate');
  }

  response.headers.set('Cache-Control', cacheDirectives.join(', '));
}

export async function generateETag(content: string): Promise<string> {
  // Simple ETag generation using hash
  const encoder = new TextEncoder();
  const data = encoder.encode(content);
  
  try {
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return `"${hashHex}"`;
  } catch {
    return `"${Date.now()}"`;
  }
}

export async function handleConditionalRequest(
  request: Request, 
  response: Response
): Promise<Response> {
  const ifNoneMatch = request.headers.get('if-none-match');
  const etag = response.headers.get('etag');
  
  if (ifNoneMatch && etag && ifNoneMatch === etag) {
    return new Response(null, { status: 304, headers: response.headers });
  }
  
  const ifModifiedSince = request.headers.get('if-modified-since');
  const lastModified = response.headers.get('last-modified');
  
  if (ifModifiedSince && lastModified) {
    const ifModifiedDate = new Date(ifModifiedSince);
    const lastModifiedDate = new Date(lastModified);
    
    if (lastModifiedDate <= ifModifiedDate) {
      return new Response(null, { status: 304, headers: response.headers });
    }
  }
  
  return response;
}

// Simple in-memory cache for frequently accessed data
class SimpleCache<T> {
  private cache = new Map<string, { data: T; expiry: number }>();
  private maxSize: number;

  constructor(maxSize = 1000) {
    this.maxSize = maxSize;
  }

  set(key: string, data: T, ttlMs: number): void {
    // Clean up expired entries if cache is full
    if (this.cache.size >= this.maxSize) {
      this.cleanup();
    }

    this.cache.set(key, {
      data,
      expiry: Date.now() + ttlMs
    });
  }

  get(key: string): T | null {
    const entry = this.cache.get(key);
    
    if (!entry) {
      return null;
    }

    if (Date.now() > entry.expiry) {
      this.cache.delete(key);
      return null;
    }

    return entry.data;
  }

  has(key: string): boolean {
    const entry = this.cache.get(key);
    
    if (!entry) {
      return false;
    }

    if (Date.now() > entry.expiry) {
      this.cache.delete(key);
      return false;
    }

    return true;
  }

  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  private cleanup(): void {
    const now = Date.now();
    const keysToDelete: string[] = [];

    for (const [key, entry] of this.cache.entries()) {
      if (now > entry.expiry) {
        keysToDelete.push(key);
      }
    }

    keysToDelete.forEach(key => this.cache.delete(key));
  }
}

// Export a global cache instance
export const globalCache = new SimpleCache<any>(500);

// Cache middleware factory
export function createCacheMiddleware(policy: CacheOptions) {
  return async (c: any, next: any) => {
    const cacheKey = `${c.req.method}:${c.req.path}:${c.req.query()}`;
    
    // Check if we have cached data
    if (c.req.method === 'GET') {
      const cached = globalCache.get(cacheKey);
      if (cached) {
        setCacheHeaders(c.res, policy);
        return c.json(cached);
      }
    }
    
    await next();
    
    // Cache the response if it's a successful GET request
    if (c.req.method === 'GET' && c.res.status === 200 && policy.maxAge && policy.maxAge > 0) {
      try {
        const responseData = await c.res.clone().json();
        globalCache.set(cacheKey, responseData, (policy.maxAge * 1000));
      } catch (e) {
        // Non-JSON response, skip caching
      }
    }
    
    setCacheHeaders(c.res, policy);
  };
}
