import { useState, memo } from 'react';
import { Shield, Star } from 'lucide-react';
import LazyImage from './LazyImage';

interface TeamLogoProps {
  src?: string;
  teamName: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  variant?: 'default' | 'outlined' | 'elevated' | 'compact';
  className?: string;
  showFallback?: boolean;
  priority?: boolean;
  onClick?: () => void;
  verified?: boolean;
  loading?: 'lazy' | 'eager';
}

const sizeClasses = {
  xs: 'w-6 h-6',
  sm: 'w-8 h-8',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-20 h-20',
  '2xl': 'w-24 h-24'
};

const textSizeClasses = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-lg',
  lg: 'text-2xl',
  xl: 'text-3xl',
  '2xl': 'text-4xl'
};

// Main TeamLogo component
export const TeamLogo = memo(function TeamLogo({
  src,
  teamName,
  size = 'md',
  variant = 'default',
  className = '',
  showFallback = true,
  priority = false,
  onClick,
  verified = false,
  loading = 'lazy'
}: TeamLogoProps) {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  const handleImageError = () => {
    setImageError(true);
    setIsLoading(false);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .slice(0, 2)
      .map(word => word.charAt(0).toUpperCase())
      .join('');
  };

  const getVariantClasses = () => {
    const baseClasses = `${sizeClasses[size]} relative flex items-center justify-center transition-all duration-300`;
    
    switch (variant) {
      case 'outlined':
        return `${baseClasses} border-2 border-gray-200 rounded-xl bg-white/90 shadow-md hover:shadow-lg hover:border-emerald-300`;
      case 'elevated':
        return `${baseClasses} rounded-2xl bg-white shadow-lg hover:shadow-xl border-2 border-white/70 transform hover:scale-110 hover:-translate-y-1`;
      case 'compact':
        return `${baseClasses} rounded-lg bg-white/80 shadow-sm hover:shadow-md border border-gray-200/50`;
      default:
        return `${baseClasses} rounded-xl bg-white/95 shadow-md hover:shadow-lg border-2 border-white/50 hover:border-emerald-200`;
    }
  };

  const getFallbackGradient = (name: string) => {
    const hash = name.split('').reduce((acc, char) => char.charCodeAt(0) + acc, 0);
    const gradients = [
      'from-emerald-400 to-teal-500',
      'from-blue-400 to-indigo-500',
      'from-purple-400 to-pink-500',
      'from-red-400 to-orange-500',
      'from-yellow-400 to-orange-500',
      'from-green-400 to-emerald-500',
      'from-teal-400 to-cyan-500',
      'from-indigo-400 to-purple-500'
    ];
    return gradients[hash % gradients.length];
  };

  const shouldShowImage = src && !imageError;
  const shouldShowFallback = !shouldShowImage && showFallback;

  return (
    <div
      className={`group ${getVariantClasses()} ${className} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      title={teamName}
      role={onClick ? 'button' : 'img'}
      aria-label={`${teamName} team logo`}
    >
      {/* Hover glow effect */}
      {isHovered && variant === 'elevated' && (
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/30 to-teal-400/30 rounded-2xl blur-lg opacity-60 -z-10 animate-pulse"></div>
      )}

      {/* Loading shimmer */}
      {isLoading && shouldShowImage && (
        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-xl animate-pulse"></div>
      )}

      {/* Image content */}
      {shouldShowImage ? (
        <LazyImage
          src={src!}
          alt={`${teamName} logo`}
          className={`w-full h-full object-contain rounded-xl transition-all duration-300 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          } ${onClick ? 'group-hover:scale-105' : ''}`}
          loading={priority ? 'eager' : loading}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      ) : shouldShowFallback ? (
        <div className={`w-full h-full bg-gradient-to-br ${getFallbackGradient(teamName)} rounded-xl flex items-center justify-center relative overflow-hidden`}>
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 bg-white/10 rounded-xl"></div>
          
          {/* Team initials */}
          <span className={`${textSizeClasses[size]} font-black text-white relative z-10 tracking-wider drop-shadow-lg`}>
            {getInitials(teamName)}
          </span>
          
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent rounded-xl"></div>
        </div>
      ) : (
        <div className="w-full h-full bg-gray-100 rounded-xl flex items-center justify-center">
          <Shield className={`${size === 'xs' ? 'h-3 w-3' : size === 'sm' ? 'h-4 w-4' : 'h-6 w-6'} text-gray-400`} />
        </div>
      )}

      {/* Verified badge */}
      {verified && (
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
          <Star className="h-2 w-2 text-white fill-current" />
        </div>
      )}

      {/* Loading indicator */}
      {isLoading && shouldShowImage && (
        <div className="absolute top-1 right-1">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
        </div>
      )}
    </div>
  );
});

// Default export
export default TeamLogo;

// Specialized variants for common use cases
export const CompactTeamLogo = memo(function CompactTeamLogo(props: Omit<TeamLogoProps, 'variant'>) {
  return <TeamLogo {...props} variant="compact" />;
});

export const ElevatedTeamLogo = memo(function ElevatedTeamLogo(props: TeamLogoProps) {
  return <TeamLogo {...props} variant="elevated" />;
});

export const OutlinedTeamLogo = memo(function OutlinedTeamLogo(props: Omit<TeamLogoProps, 'variant'>) {
  return <TeamLogo {...props} variant="outlined" />;
});

// Hook for preloading team logos
export function useTeamLogosPreload(logoUrls: string[]) {
  const validUrls = logoUrls.filter(Boolean);
  
  // Note: This would need to be implemented with proper React hooks
  // For now, this is a placeholder for future implementation
  console.log('Preloading team logos:', validUrls);
}

// Team logo with enhanced features for match displays
export const MatchTeamLogo = memo(function MatchTeamLogo({
  teamName,
  logoUrl,
  isHome = false,
  size = 'lg',
  onClick,
  verified = false
}: {
  teamName: string;
  logoUrl?: string;
  isHome?: boolean;
  size?: TeamLogoProps['size'];
  onClick?: () => void;
  verified?: boolean;
}) {
  return (
    <div className="relative group">
      <ElevatedTeamLogo
        src={logoUrl}
        teamName={teamName}
        size={size}
        onClick={onClick}
        verified={verified}
        priority={size === 'xl' || size === '2xl'}
      />
      
      {/* Home/Away indicator */}
      <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 px-2 py-1 rounded-lg text-xs font-bold ${
        isHome 
          ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' 
          : 'bg-teal-100 text-teal-700 border border-teal-200'
      }`}>
        {isHome ? 'HOME' : 'AWAY'}
      </div>
    </div>
  );
});
