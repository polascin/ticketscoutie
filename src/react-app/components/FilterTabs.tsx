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

export default function FilterTabs({ 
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
        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md' 
        : 'text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50',
      blue: isActive 
        ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md' 
        : 'text-blue-600 hover:text-blue-700 hover:bg-blue-50',
      purple: isActive 
        ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-md' 
        : 'text-purple-600 hover:text-purple-700 hover:bg-purple-50',
      indigo: isActive 
        ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md' 
        : 'text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50',
      red: isActive 
        ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md' 
        : 'text-red-600 hover:text-red-700 hover:bg-red-50'
    };
    
    return colorMap[color as keyof typeof colorMap] || colorMap.emerald;
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-grey-100 overflow-hidden ${className}`}>
      {/* Filter Header */}
      <div className="px-4 py-3 bg-grey-50 border-b border-grey-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-grey-600" aria-hidden="true" />
            <h3 className="text-sm font-medium text-grey-900">Filter Matches</h3>
          </div>
          
          {matchCounts && (
            <div className="text-xs text-grey-500">
              {loading ? (
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-grey-400 rounded-full animate-pulse"></div>
                  <span>Updating...</span>
                </div>
              ) : (
                <span>
                  {matchCounts[activeFilter] || 0} matches
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="p-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Match filters">
          {filters.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeFilter === filter.id;
            const count = matchCounts?.[filter.id];
            
            return (
              <button
                key={filter.id}
                onClick={() => onFilterChange(filter.id)}
                className={`
                  relative flex items-center px-4 py-3 rounded-lg text-sm font-medium 
                  transition-all duration-200 group focus:outline-none focus:ring-2 
                  focus:ring-emerald-500 focus:ring-offset-2 min-w-0
                  ${getFilterColorClasses(filter.color, isActive)}
                  ${loading ? 'opacity-75 cursor-wait' : ''}
                `}
                role="tab"
                aria-selected={isActive}
                aria-controls={`matches-${filter.id}`}
                disabled={loading}
                title={filter.description}
              >
                <Icon className="h-4 w-4 mr-2 flex-shrink-0" aria-hidden="true" />
                
                {/* Responsive text labels */}
                <span className="hidden lg:inline">{filter.label}</span>
                <span className="hidden sm:inline lg:hidden">{filter.shortLabel}</span>
                <span className="sm:hidden">{filter.shortLabel}</span>
                
                {/* Count badge */}
                {count !== undefined && count > 0 && (
                  <span className={`
                    ml-2 px-2 py-1 text-xs font-medium rounded-full transition-colors
                    ${isActive 
                      ? 'bg-white/20 text-white' 
                      : 'bg-grey-100 text-grey-600 group-hover:bg-grey-200'
                    }
                  `}>
                    {count > 99 ? '99+' : count}
                  </span>
                )}
                
                {/* Loading indicator */}
                {loading && isActive && (
                  <div className="ml-2">
                    <div className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin"></div>
                  </div>
                )}

                {/* Tooltip for mobile */}
                <div className={`
                  absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 
                  bg-grey-900 text-white text-xs rounded whitespace-nowrap opacity-0 
                  group-hover:opacity-100 transition-opacity pointer-events-none z-10 sm:hidden
                  ${isActive ? 'bg-grey-800' : ''}
                `}>
                  {filter.description}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-grey-900"></div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter description */}
      <div className="px-4 py-3 bg-grey-50 border-t border-grey-100">
        <p className="text-xs text-grey-600 text-center">
          {filters.find(f => f.id === activeFilter)?.description}
        </p>
      </div>
    </div>
  );
}

// Compact version for smaller spaces
export function CompactFilterTabs({ 
  activeFilter, 
  onFilterChange, 
  matchCounts,
  className = ''
}: FilterTabsProps) {
  const filters = [
    { id: 'all' as const, label: 'All', icon: Globe },
    { id: 'today' as const, label: 'Today', icon: Calendar },
    { id: 'this-week' as const, label: 'Week', icon: Clock },
    { id: 'high-demand' as const, label: 'Hot', icon: TrendingUp }
  ];

  return (
    <div className={`bg-white rounded-lg p-1 shadow-sm border border-grey-200 ${className}`}>
      <div className="flex space-x-1" role="tablist">
        {filters.map((filter) => {
          const Icon = filter.icon;
          const isActive = activeFilter === filter.id;
          const count = matchCounts?.[filter.id];
          
          return (
            <button
              key={filter.id}
              onClick={() => onFilterChange(filter.id)}
              className={`
                relative flex items-center justify-center px-3 py-2 rounded-md text-xs font-medium 
                transition-all duration-200 min-w-0 flex-1
                ${isActive
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-grey-600 hover:text-grey-900 hover:bg-grey-100'
                }
              `}
              role="tab"
              aria-selected={isActive}
              title={`${filter.label} matches`}
            >
              <Icon className="h-3 w-3 mr-1" aria-hidden="true" />
              <span>{filter.label}</span>
              {count !== undefined && count > 0 && (
                <span className={`
                  ml-1 px-1 text-xs rounded-full
                  ${isActive ? 'bg-white/20' : 'bg-grey-200 text-grey-600'}
                `}>
                  {count > 9 ? '9+' : count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Filter tabs skeleton loader
export function FilterTabsSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-grey-100 animate-pulse">
      <div className="px-4 py-3 bg-grey-50 border-b border-grey-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-grey-300 rounded"></div>
            <div className="w-20 h-4 bg-grey-300 rounded"></div>
          </div>
          <div className="w-16 h-3 bg-grey-300 rounded"></div>
        </div>
      </div>
      
      <div className="p-3">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center px-4 py-3 bg-grey-200 rounded-lg">
              <div className="w-4 h-4 bg-grey-300 rounded mr-2"></div>
              <div className="w-12 h-4 bg-grey-300 rounded"></div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="px-4 py-3 bg-grey-50 border-t border-grey-100">
        <div className="w-48 h-3 bg-grey-300 rounded mx-auto"></div>
      </div>
    </div>
  );
}
