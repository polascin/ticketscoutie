import { useState, useRef, useEffect } from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  placeholder?: string;
  webpSrc?: string;
  avifSrc?: string;
  sizes?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  onLoad?: () => void;
  onError?: () => void;
}

export default function LazyImage({
  src,
  alt,
  className = '',
  width,
  height,
  placeholder = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMSIgaGVpZ2h0PSIxIiB2aWV3Qm94PSIwIDAgMSAxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IGZpbGw9IiNmNWY1ZjUiIHdpZHRoPSIxIiBoZWlnaHQ9IjEiLz48L3N2Zz4=',
  webpSrc,
  avifSrc,
  sizes,
  loading = 'lazy',
  fetchPriority = 'auto',
  onLoad,
  onError
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(loading === 'eager');
  const [error, setError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (loading === 'eager') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '50px 0px' }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [loading]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setError(true);
    onError?.();
  };

  const shouldLoad = isInView || loading === 'eager';
  const imgSrc = shouldLoad && !error ? src : placeholder;

  const imgProps = {
    ref: imgRef,
    alt,
    className: `${className} ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`,
    width,
    height,
    loading,
    fetchPriority,
    onLoad: handleLoad,
    onError: handleError,
    sizes
  };

  // Use picture element for modern image formats
  if ((avifSrc || webpSrc) && shouldLoad) {
    return (
      <picture>
        {avifSrc && (
          <source
            srcSet={avifSrc}
            type="image/avif"
            sizes={sizes}
          />
        )}
        {webpSrc && (
          <source
            srcSet={webpSrc}
            type="image/webp"
            sizes={sizes}
          />
        )}
        <img {...imgProps} src={imgSrc} />
      </picture>
    );
  }

  return <img {...imgProps} src={imgSrc} />;
}

// Hook for managing image preloading
export function useImagePreload(images: string[]) {
  useEffect(() => {
    const preloadPromises = images.map(src => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = reject;
        img.src = src;
      });
    });

    Promise.allSettled(preloadPromises).then(results => {
      const failed = results.filter(result => result.status === 'rejected');
      if (failed.length > 0) {
        console.warn(`Failed to preload ${failed.length} images`);
      }
    });
  }, [images]);
}

// Component for critical above-the-fold images
export function CriticalImage({ 
  src, 
  alt, 
  className = '',
  ...props 
}: LazyImageProps) {
  return (
    <LazyImage
      src={src}
      alt={alt}
      className={className}
      loading="eager"
      fetchPriority="high"
      {...props}
    />
  );
}
