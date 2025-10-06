import { Link } from 'react-router';

interface LogoProps {
  size?: 'small' | 'medium' | 'large' | 'extra-large';
  showText?: boolean;
  variant?: 'default' | 'white' | 'dark';
  href?: string;
  className?: string;
  onClick?: () => void;
}

export default function Logo({ 
  size = 'medium', 
  showText = true, 
  variant = 'default',
  href = '/',
  className = '',
  onClick
}: LogoProps) {
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-10 h-10',
    large: 'w-16 h-16',
    'extra-large': 'w-24 h-24'
  };

  const textSizeClasses = {
    small: 'text-lg',
    medium: 'text-xl',
    large: 'text-3xl',
    'extra-large': 'text-4xl'
  };

  const logoSrc = 'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticket-scoutie-logo.png';

  const getTextColor = () => {
    switch (variant) {
      case 'white': return 'text-white';
      case 'dark': return 'text-grey-900';
      default: return 'text-grey-900';
    }
  };

  const getImageFilter = () => {
    return variant === 'white' ? 'brightness-0 invert' : '';
  };

  const content = (
    <div className={`flex items-center space-x-3 ${className}`}>
      <img 
        src={logoSrc}
        alt="Ticket Scoutie Logo" 
        className={`${sizeClasses[size]} object-contain transition-transform duration-200 hover:scale-105 ${getImageFilter()}`}
        loading="eager"
        decoding="async"
      />
      {showText && (
        <span className={`${textSizeClasses[size]} font-bold ${getTextColor()} select-none`}>
          Ticket Scoutie
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link 
        to={href} 
        className="inline-flex transition-opacity duration-200 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 rounded-lg"
        onClick={onClick}
        aria-label="Ticket Scoutie Home"
      >
        {content}
      </Link>
    );
  }

  return (
    <div 
      className={onClick ? 'cursor-pointer' : ''}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {content}
    </div>
  );
}

// Specialised logo components for specific use cases
export function LogoIcon({ 
  size = 'medium', 
  className = '',
  variant = 'default',
  onClick
}: Pick<LogoProps, 'size' | 'className' | 'variant' | 'onClick'>) {
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-10 h-10',
    large: 'w-16 h-16',
    'extra-large': 'w-24 h-24'
  };

  const getImageFilter = () => {
    return variant === 'white' ? 'brightness-0 invert' : '';
  };

  return (
    <img 
      src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticket-scoutie-logo.png"
      alt="Ticket Scoutie" 
      className={`${sizeClasses[size]} object-contain transition-transform duration-200 hover:scale-105 ${getImageFilter()} ${className} ${onClick ? 'cursor-pointer' : ''}`}
      loading="eager"
      decoding="async"
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    />
  );
}

export function LogoHorizontal({ 
  size = 'medium', 
  className = '',
  href,
  onClick
}: Pick<LogoProps, 'size' | 'className' | 'href' | 'onClick'>) {
  const sizeClasses = {
    small: 'h-8',
    medium: 'h-12',
    large: 'h-16',
    'extra-large': 'h-20'
  };

  const logoSrc = 'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticket-scoutie-logo-horizontal.png';

  const image = (
    <img 
      src={logoSrc}
      alt="Ticket Scoutie" 
      className={`${sizeClasses[size]} w-auto object-contain transition-transform duration-200 hover:scale-105 ${className}`}
      loading="eager"
      decoding="async"
    />
  );

  if (href) {
    return (
      <Link 
        to={href}
        className="inline-block transition-opacity duration-200 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 rounded-lg"
        onClick={onClick}
        aria-label="Ticket Scoutie Home"
      >
        {image}
      </Link>
    );
  }

  return (
    <div 
      className={onClick ? 'cursor-pointer' : ''}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {image}
    </div>
  );
}

// Favicon component for dynamic favicon updates
export function updateFavicon() {
  const faviconUrl = 'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticket-scoutie-favicon.png';
  
  // Update existing favicon or create new one
  let favicon = document.querySelector('link[rel="icon"]') as HTMLLinkElement;
  if (!favicon) {
    favicon = document.createElement('link');
    favicon.rel = 'icon';
    favicon.type = 'image/png';
    document.head.appendChild(favicon);
  }
  
  favicon.href = faviconUrl;
  
  // Update apple touch icon
  let appleFavicon = document.querySelector('link[rel="apple-touch-icon"]') as HTMLLinkElement;
  if (!appleFavicon) {
    appleFavicon = document.createElement('link');
    appleFavicon.rel = 'apple-touch-icon';
    appleFavicon.sizes = '180x180';
    document.head.appendChild(appleFavicon);
  }
  
  appleFavicon.href = faviconUrl;
}

// Logo preloader for performance
export function preloadLogos() {
  const logos = [
    'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticket-scoutie-logo.png',
    'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticket-scoutie-logo-horizontal.png',
    'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticket-scoutie-favicon.png'
  ];

  logos.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    link.fetchPriority = 'high';
    document.head.appendChild(link);
  });
}
