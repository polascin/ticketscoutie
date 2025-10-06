import { memo } from 'react';
import { Calendar, TrendingUp, Globe, Filter, Users, Clock } from 'lucide-react';
import { MatchFilter } from '@/shared/types';

interface FilterTabsProps {
  activeFilter: MatchFilter;
  onFilterChange: (filter: MatchFilter) => void;
  matchCounts?: {
    all: number;
    'high-demand': number;
    today: number;
    'this-week': number;
    'this-month': number;
  };
  loading?: boolean;
  className?: string;
}

export default memo(function FilterTabs({ 
  activeFilter, 
  onFilterChange, 
  matchCounts,
  loading = false,
  className = ''
}: FilterTabsProps) {
  const filters = [
    {
      id: 'all' as const,
      label: 'All Matches',
      shortLabel: 'All',
      icon: Globe,
      description: 'View all upcoming fixtures',
      color: 'emerald'
    },
    {
      id: 'today' as const,
      label: 'Today',
      shortLabel: 'Today',
      icon: Calendar,
      description: 'Matches happening today',
      color: 'blue'
    },
    {
      id: 'this-week' as const,
      label: 'This Week',
      shortLabel: 'Week',
      icon: Clock,
      description: 'Matches in the next 7 days',
      color: 'purple'
    },
    {
      id: 'this-month' as const,
      label: 'This Month',
      shortLabel: 'Month',
      icon: Users,
      description: 'Matches in the next 30 days',
      color: 'indigo'
    },
    {
      id: 'high-demand' as const,
      label: 'High Demand',
      shortLabel: 'Hot',
      icon: TrendingUp,
      description: 'Popular matches selling fast',
      color: 'red'
    }
  ];

  const getFilterColorClasses = (color: string, isActive: boolean) => {
    const colorMap = {
      emerald: isActive 
        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg border-emerald-600' 
        : 'text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 border-emerald-200 hover:border-emerald-300',
      blue: isActive 
        ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg border-blue-600' 
        : 'text-blue-600 hover:text-blue-700 hover:bg-blue-50 border-blue-200 hover:border-blue-300',
      purple: isActive 
        ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg border-purple-600' 
        : 'text-purple-600 hover:text-purple-700 hover:bg-purple-50 border-purple-200 hover:border-purple-300',
      indigo: isActive 
        ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg border-indigo-600' 
        : 'text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 border-indigo-200 hover:border-indigo-300',
      red: isActive 
        ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg border-red-600' 
        : 'text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200 hover:border-red-300'
    };
    
    return colorMap[color as keyof typeof colorMap] || colorMap.emerald;
  };

  return (
    <section 
      className={`bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 overflow-hidden ${className}`}
      aria-labelledby="filter-heading"
    >
      {/* Filter Header */}
      <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <Filter className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            </div>
            <h2 id="filter-heading" className="text-lg font-bold text-gray-900">
              Filter Matches
            </h2>
          </div>
          
          {matchCounts && (
            <div className="flex items-center space-x-2">
              {loading ? (
                <div className="flex items-center space-x-2 text-gray-500">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Updating...</span>
                </div>
              ) : (
                <div className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
                  <span className="text-sm font-bold">
                    {matchCounts[activeFilter] || 0} matches
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="p-6">
        <div 
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3" 
          role="tablist" 
          aria-label="Match filter options"
        >
          {filters.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeFilter === filter.id;
            const count = matchCounts?.[filter.id];
            
            return (
              <button
                key={filter.id}
                onClick={() => !loading && onFilterChange(filter.id)}
                className={`
                  group relative flex flex-col items-center p-4 rounded-xl text-sm font-bold 
                  transition-all duration-300 border-2 transform hover:scale-105
                  focus:outline-none focus:ring-4 focus:ring-emerald-500/30
                  ${getFilterColorClasses(filter.color, isActive)}
                  ${loading ? 'opacity-50 cursor-wait' : 'cursor-pointer'}
                  ${isActive ? 'transform scale-105' : ''}
                `}
                role="tab"
                aria-selected={isActive}
                aria-controls={`matches-${filter.id}`}
                disabled={loading}
                title={filter.description}
              >
                {/* Icon with enhanced styling */}
                <div className={`
                  p-3 rounded-xl mb-3 transition-all duration-300 group-hover:scale-110
                  ${isActive 
                    ? 'bg-white/20 shadow-lg' 
                    : 'bg-current/10 group-hover:bg-current/20'
                  }
                `}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                
                {/* Responsive text labels */}
                <div className="text-center">
                  <span className="hidden lg:block text-sm font-bold leading-tight">
                    {filter.label}
                  </span>
                  <span className="hidden sm:block lg:hidden text-sm font-bold">
                    {filter.shortLabel}
                  </span>
                  <span className="sm:hidden text-xs font-bold">
                    {filter.shortLabel}
                  </span>
                </div>
                
                {/* Count badge */}
                {count !== undefined && count > 0 && (
                  <div className={`
                    absolute -top-2 -right-2 min-w-[24px] h-6 px-2 py-1 text-xs font-bold rounded-full
                    flex items-center justify-center transition-all duration-300 shadow-lg
                    ${isActive 
                      ? 'bg-white text-emerald-600 border-2 border-emerald-600' 
                      : 'bg-gray-100 text-gray-700 border border-gray-300 group-hover:bg-white'
                    }
                  `}>
                    {count > 99 ? '99+' : count}
                  </div>
                )}
                
                {/* Loading indicator */}
                {loading && isActive && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/20 rounded-xl">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  </div>
                )}

                {/* Active indicator */}
                {isActive && (
                  <div className="absolute inset-0 rounded-xl border-2 border-white/30 pointer-events-none">
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent"></div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter description */}
      <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200">
        <div className="text-center">
          <p className="text-sm text-gray-600 font-medium">
            {filters.find(f => f.id === activeFilter)?.description}
          </p>
          {!loading && matchCounts && (
            <p className="text-xs text-gray-500 mt-1">
              Total available matches: {Object.values(matchCounts).reduce((a, b) => Math.max(a, b), 0)}
            </p>
          )}
        </div>
      </div>
    </section>
  );
});

// Compact version for smaller spaces
export const CompactFilterTabs = memo(function CompactFilterTabs({ 
  activeFilter, 
  onFilterChange, 
  matchCounts,
  loading = false,
  className = ''
}: FilterTabsProps) {
  const filters = [
    { id: 'all' as const, label: 'All', icon: Globe, color: 'emerald' },
    { id: 'today' as const, label: 'Today', icon: Calendar, color: 'blue' },
    { id: 'this-week' as const, label: 'Week', icon: Clock, color: 'purple' },
    { id: 'high-demand' as const, label: 'Hot', icon: TrendingUp, color: 'red' }
  ];

  return (
    <div className={`bg-white/95 backdrop-blur-sm rounded-xl p-2 shadow-lg border border-white/50 ${className}`}>
      <div className="flex space-x-1" role="tablist" aria-label="Compact match filters">
        {filters.map((filter) => {
          const Icon = filter.icon;
          const isActive = activeFilter === filter.id;
          const count = matchCounts?.[filter.id];
          
          return (
            <button
              key={filter.id}
              onClick={() => !loading && onFilterChange(filter.id)}
              className={`
                group relative flex items-center justify-center px-4 py-3 rounded-lg text-sm font-bold 
                transition-all duration-200 flex-1 min-w-0
                focus:outline-none focus:ring-2 focus:ring-emerald-500/30
                ${isActive
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-gray-200 hover:border-gray-300'
                }
                ${loading ? 'opacity-50 cursor-wait' : 'cursor-pointer'}
              `}
              role="tab"
              aria-selected={isActive}
              title={`${filter.label} matches${count ? ` (${count})` : ''}`}
              disabled={loading}
            >
              <Icon className="h-4 w-4 mr-2 flex-shrink-0" aria-hidden="true" />
              <span className="truncate">{filter.label}</span>
              {count !== undefined && count > 0 && (
                <span className={`
                  ml-2 px-2 py-1 text-xs font-bold rounded-full transition-colors
                  ${isActive ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'}
                `}>
                  {count > 9 ? '9+' : count}
                </span>
              )}
              
              {loading && isActive && (
                <div className="ml-2 w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin"></div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
});

// Filter tabs skeleton loader
export const FilterTabsSkeleton = memo(function FilterTabsSkeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 animate-pulse ${className}`}>
      <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gray-300 rounded-lg"></div>
            <div className="w-32 h-6 bg-gray-300 rounded"></div>
          </div>
          <div className="w-20 h-5 bg-gray-300 rounded-full"></div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center p-4 border-2 border-gray-200 rounded-xl">
              <div className="w-12 h-12 bg-gray-300 rounded-xl mb-3"></div>
              <div className="w-16 h-4 bg-gray-300 rounded"></div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200">
        <div className="w-64 h-4 bg-gray-300 rounded mx-auto"></div>
        <div className="w-40 h-3 bg-gray-300 rounded mx-auto mt-2"></div>
      </div>
    </div>
  );
});
