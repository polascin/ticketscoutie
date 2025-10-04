import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@getmocha/users-service/react';
import Header from '@/react-app/components/Header';
import MatchCard from '@/react-app/components/MatchCard';
import FilterTabs from '@/react-app/components/FilterTabs';
import SupportedCoverage from '@/react-app/components/SupportedCoverage';
import Footer from '@/react-app/components/Footer';
import SEOHead from '@/react-app/components/SEOHead';
import { usePageSEO, OptimizedImage, generateLocalBusinessSchema, injectStructuredData } from '@/react-app/components/EnhancedSEO';
import { 
  Loader2, 
  TrendingUp, 
  Calendar, 
  Users, 
  Zap, 
  Bell, 
  Shield, 
  Star,
  ChevronRight,
  PlayCircle,
  Clock,
  Globe,
  Target,
  Sparkles
} from 'lucide-react';
import type { MatchFilter } from '@/shared/types';

interface Match {
  id: number;
  home_team_name: string;
  away_team_name: string;
  home_team_logo?: string;
  away_team_logo?: string;
  league_name: string;
  match_date: string;
  venue?: string;
  ticket_url?: string;
  official_platform?: string;
  is_high_demand: boolean;
}

interface MatchCounts {
  all: number;
  'high-demand': number;
  today: number;
  'this-week': number;
  'this-month': number;
}

export default function Home() {
  const navigate = useNavigate();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<MatchFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showEnhancedView, setShowEnhancedView] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user, redirectToLogin } = useAuth();

  // Enhanced SEO for homepage
  usePageSEO({
    title: 'TicketScoutie - Your Gateway to Football Matches',
    description: 'Smart football ticket monitoring for Premier League, Champions League & more. Get instant alerts when tickets are available. Never miss your team again.',
    keywords: [
      'football tickets', 'Premier League tickets', 'Champions League tickets',
      'ticket alerts', 'automated ticket purchase', 'football ticket monitoring',
      'Manchester United tickets', 'Liverpool tickets', 'Arsenal tickets',
      'Chelsea tickets', 'Manchester City tickets', 'official tickets',
      'UEFA tickets', 'Ticketmaster', 'ticket availability alerts'
    ],
    canonicalUrl: 'https://ticketscoutie.mocha.app/',
    ogImage: 'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png',
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    alternateUrls: {
      'en': 'https://ticketscoutie.mocha.app/',
      'en-GB': 'https://ticketscoutie.mocha.app/',
      'x-default': 'https://ticketscoutie.mocha.app/'
    }
  });

  // Computed values for better performance
  const matchCounts = useMemo<MatchCounts>(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    const nextMonth = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

    return {
      all: matches.length,
      'high-demand': matches.filter(m => m.is_high_demand).length,
      today: matches.filter(m => {
        const matchDate = new Date(m.match_date);
        return matchDate >= today && matchDate < new Date(today.getTime() + 24 * 60 * 60 * 1000);
      }).length,
      'this-week': matches.filter(m => {
        const matchDate = new Date(m.match_date);
        return matchDate >= today && matchDate <= nextWeek;
      }).length,
      'this-month': matches.filter(m => {
        const matchDate = new Date(m.match_date);
        return matchDate >= today && matchDate <= nextMonth;
      }).length
    };
  }, [matches]);

  const filteredMatches = useMemo(() => {
    let filtered = matches;

    // Apply filter
    if (activeFilter === 'high-demand') {
      filtered = filtered.filter(m => m.is_high_demand);
    } else if (activeFilter === 'today') {
      const today = new Date();
      const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const todayEnd = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);
      filtered = filtered.filter(m => {
        const matchDate = new Date(m.match_date);
        return matchDate >= todayStart && matchDate < todayEnd;
      });
    } else if (activeFilter === 'this-week') {
      const today = new Date();
      const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(m => {
        const matchDate = new Date(m.match_date);
        return matchDate >= today && matchDate <= weekFromNow;
      });
    } else if (activeFilter === 'this-month') {
      const today = new Date();
      const monthFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(m => {
        const matchDate = new Date(m.match_date);
        return matchDate >= today && matchDate <= monthFromNow;
      });
    }

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(m => 
        m.home_team_name.toLowerCase().includes(query) ||
        m.away_team_name.toLowerCase().includes(query) ||
        m.league_name.toLowerCase().includes(query) ||
        m.venue?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [matches, activeFilter, searchQuery]);

  useEffect(() => {
    loadMatches();
  }, []);

  // Inject local business structured data
  useEffect(() => {
    const localBusinessData = generateLocalBusinessSchema();
    injectStructuredData(localBusinessData, 'local-business-schema');
  }, []);

  const loadMatches = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/matches');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setMatches(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to load matches:', error);
      setError('Failed to load matches. Please try again later.');
      setMatches([]);
    } finally {
      setLoading(false);
    }
  };

  const createAlert = async (matchId: number) => {
    if (!user) {
      alert('Please sign in to create alerts.');
      return;
    }

    try {
      const response = await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          alert_type: 'availability',
          match_id: matchId,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create alert');
      }
      
      alert(`Alert created successfully for match ${matchId}!`);
    } catch (error) {
      console.error('Failed to create alert:', error);
      alert('Failed to create alert. Please try again.');
    }
  };

  const handleRetry = () => {
    loadMatches();
  };

  const handleGetStarted = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/register');
    }
  };

  const handleSignIn = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      redirectToLogin();
    }
  };

  const handleWatchDemo = () => {
    // Scroll to supported coverage section to show platform features
    document.getElementById('coverage')?.scrollIntoView({ behavior: 'smooth' });
  };

  const stats = [
    { 
      label: 'Upcoming Matches', 
      value: matches.length.toString(), 
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      change: '+12%',
      changeType: 'positive' as const
    },
    { 
      label: 'High Demand', 
      value: matches.filter(m => m.is_high_demand).length.toString(), 
      icon: TrendingUp,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      change: '+5%',
      changeType: 'positive' as const
    },
    { 
      label: 'Leagues Covered', 
      value: new Set(matches.map(m => m.league_name)).size.toString(), 
      icon: Users,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      change: '+2%',
      changeType: 'positive' as const
    }
  ];

  const features = [
    {
      icon: Bell,
      title: 'Smart Alerts',
      description: 'Get notified instantly when tickets become available for your favourite teams.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Shield,
      title: 'Official Sources',
      description: 'Monitor verified ticket platforms including Ticketmaster, UEFA, and club stores.',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      icon: Target,
      title: 'Price Tracking',
      description: 'Track price changes across multiple platforms and get alerts when prices drop.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Zap,
      title: 'Auto Purchase',
      description: 'Automatically secure tickets when they match your criteria (Pro plan).',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const homeStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Football Ticket Monitoring - TicketScoutie",
    "description": "Discover official ticket sources for UK and European league matches. Track high-demand games and never miss your favourite team's fixtures.",
    "url": "https://ticketscoutie.mocha.app/",
    "mainEntity": {
      "@type": "ItemList",
      "name": "Upcoming Football Matches",
      "numberOfItems": matches.length,
      "itemListElement": matches.slice(0, 10).map((match, index) => ({
        "@type": "SportsEvent",
        "position": index + 1,
        "name": `${match.home_team_name} vs ${match.away_team_name}`,
        "startDate": match.match_date,
        "location": {
          "@type": "Place",
          "name": match.venue || "TBD"
        }
      }))
    },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://ticketscoutie.mocha.app/"
        }
      ]
    }
  };

  return (
    <div className="min-h-screen">
      <SEOHead
        title="TicketScoutie - Your Gateway to Football Matches"
        description="Smart football ticket monitoring for Premier League, Champions League & more. Get instant alerts when tickets are available. Never miss your team again."
        keywords={[
          'football tickets', 'Premier League tickets', 'Champions League tickets', 
          'ticket alerts', 'automated ticket purchase', 'football ticket monitoring',
          'Manchester United tickets', 'Liverpool tickets', 'Arsenal tickets',
          'Chelsea tickets', 'Manchester City tickets', 'official tickets',
          'UEFA tickets', 'Ticketmaster', 'ticket availability alerts'
        ]}
        canonicalUrl="https://ticketscoutie.mocha.app/"
        structuredData={homeStructuredData}
      />
      <Header onSearchChange={setSearchQuery} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Hero Section */}
        <div className="text-center mb-12 relative">
          {/* Background decorative elements */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
            <div className="absolute top-40 right-10 w-32 h-32 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-teal-100 rounded-full mix-blend-multiply filter blur-xl opacity-50"></div>
          </div>

          <div className="flex items-center justify-center mb-8 logo-container relative">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
              <OptimizedImage 
                src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png"
                webpSrc="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png"
                alt="TicketScoutie - Football Ticket Monitoring Service Logo"
                className="relative w-20 h-20 object-contain mr-4 group-hover:scale-110 transition-transform duration-300"
                lazy={false}
                sizes="80px"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="text-left">
              <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 tracking-tight">
                TicketScoutie
              </h1>
              <p className="text-lg text-emerald-600 font-semibold tracking-wider uppercase mt-1">
                Smart Ticket Monitoring
              </p>
            </div>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
              Never Miss Your 
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                Favourite Match
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Intelligent monitoring across 16+ platforms for Premier League, Champions League, 
              and European matches. Get instant alerts and never miss out again.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <button
                onClick={handleGetStarted}
                className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-lg font-bold rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-500/30"
                aria-label={user ? 'Go to Dashboard' : 'Start Free Trial'}
              >
                <Sparkles className="h-5 w-5 mr-2 group-hover:animate-pulse" />
                {user ? 'Go to Dashboard' : 'Start Free Trial'}
                <ChevronRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={handleWatchDemo}
                className="group inline-flex items-center px-6 py-4 bg-white/80 backdrop-blur-sm border-2 border-gray-200 text-gray-700 text-lg font-semibold rounded-2xl hover:bg-white hover:border-emerald-300 transition-all duration-300 hover:scale-102 focus:outline-none focus:ring-4 focus:ring-gray-500/20"
                aria-label="Watch Demo"
              >
                <PlayCircle className="h-5 w-5 mr-2 text-emerald-600 group-hover:scale-110 transition-transform" />
                Watch Demo
              </button>
            </div>

            {/* Trust indicators and Sign In */}
            <div className="flex flex-col items-center justify-center space-y-4 pt-6">
              <div className="flex flex-wrap items-center justify-center space-x-6 sm:space-x-8 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-emerald-500" />
                  <span>Trusted by 50k+ fans</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span>4.9/5 rating</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4 text-blue-500" />
                  <span>16+ platforms</span>
                </div>
              </div>
              
              {!user && (
                <div className="text-center">
                  <p className="text-gray-600 text-sm mb-2">
                    Already have an account?
                  </p>
                  <button
                    onClick={handleSignIn}
                    className="inline-flex items-center px-4 py-2 text-emerald-600 hover:text-emerald-700 font-semibold text-sm border border-emerald-200 hover:border-emerald-300 rounded-lg hover:bg-emerald-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  >
                    Sign In
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Enhanced Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative glass-card rounded-2xl p-6 hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`p-3 rounded-xl ${stat.bgColor} ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <p className="text-3xl font-black text-gray-900 group-hover:text-emerald-600 transition-colors">
                          {stat.value}
                        </p>
                        <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                      </div>
                    </div>
                    <div className={`text-xs font-bold px-2 py-1 rounded-full ${
                      stat.changeType === 'positive' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {stat.change}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enhanced Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="group">
                <div className="glass-card rounded-2xl p-6 h-full hover:scale-105 transition-all duration-300 text-center">
                  <div className={`inline-flex p-4 rounded-2xl ${feature.bgColor} ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enhanced Coverage Info */}
        <div className="mb-8">
          <div className="glass-gradient-emerald rounded-3xl p-8 text-center">
            <h3 className="text-3xl font-black text-gray-900 mb-4 flex items-center justify-center">
              <Globe className="h-8 w-8 mr-3 text-emerald-600" />
              Comprehensive Football Coverage
            </h3>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
              We monitor tickets across multiple platforms, leagues, and teams to ensure you never miss out on your favourite matches
            </p>
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-6">
              <div className="text-center">
                <div className="text-4xl font-black text-emerald-600 mb-2">16</div>
                <div className="text-sm text-gray-600 font-semibold">Ticket Platforms</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-blue-600 mb-2">28</div>
                <div className="text-sm text-gray-600 font-semibold">Football Leagues</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-purple-600 mb-2">78+</div>
                <div className="text-sm text-gray-600 font-semibold">Professional Teams</div>
              </div>
            </div>
            <a
              href="#coverage"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('coverage')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-bold transition-colors hover:underline group"
            >
              View Full Coverage Details
              <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Enhanced Filter Tabs and View Toggle */}
        <div className="mb-8 flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0">
          <FilterTabs 
            activeFilter={activeFilter} 
            onFilterChange={setActiveFilter}
            matchCounts={matchCounts}
            loading={loading}
            className="flex-1"
          />
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowEnhancedView(!showEnhancedView)}
              className={`flex items-center px-4 py-2 text-sm font-medium rounded-xl border transition-all duration-300 ${
                showEnhancedView
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white border-blue-600 shadow-lg'
                  : 'bg-white/80 backdrop-blur-sm text-gray-700 border-gray-300 hover:bg-white hover:border-blue-300'
              }`}
            >
              <Zap className="h-4 w-4 mr-2" />
              {showEnhancedView ? 'Enhanced View' : 'Standard View'}
            </button>
          </div>
        </div>

        {/* Enhanced Matches Section */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="relative">
              <Loader2 className="h-12 w-12 animate-spin text-emerald-600" />
              <div className="absolute inset-0 h-12 w-12 border-2 border-emerald-200 rounded-full animate-pulse"></div>
            </div>
            <p className="mt-4 text-gray-600 font-medium">Loading upcoming matches...</p>
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <div className="glass-card rounded-2xl p-8 max-w-md mx-auto">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Unable to Load Matches</h3>
              <p className="text-gray-600 mb-4">{error}</p>
              <button
                onClick={handleRetry}
                className="btn-primary"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : filteredMatches.length === 0 ? (
          <div className="text-center py-16">
            <div className="glass-card rounded-2xl p-8 max-w-md mx-auto">
              <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No matches found</h3>
              <p className="text-gray-600 mb-4">
                {searchQuery 
                  ? 'Try adjusting your search terms or filters' 
                  : 'Check back later for upcoming fixtures'
                }
              </p>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="btn-secondary"
                >
                  Clear Search
                </button>
              )}
            </div>
          </div>
        ) : (
          <div>
            {/* Results summary */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-gray-500" />
                <p className="text-gray-600">
                  Showing <span className="font-bold text-gray-900">{filteredMatches.length}</span> of{' '}
                  <span className="font-bold text-gray-900">{matches.length}</span> matches
                  {searchQuery && (
                    <span> for "<span className="font-semibold text-emerald-600">{searchQuery}</span>"</span>
                  )}
                </p>
              </div>
            </div>

            {/* Matches grid */}
            <div className={`grid gap-6 ${
              showEnhancedView 
                ? 'grid-cols-1 lg:grid-cols-2' 
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}>
              {filteredMatches.map((match) => (
                <MatchCard 
                  key={match.id} 
                  match={{
                    ...match,
                    home_team_id: 1,
                    away_team_id: 2,
                    league_id: 1,
                    status: 'scheduled',
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                  }} 
                  showPriceTracker={showEnhancedView}
                  onCreateAlert={createAlert}
                  className="animate-fade-in"
                />
              ))}
            </div>
          </div>
        )}

        {/* Supported Coverage Section */}
        <div id="coverage" className="mt-16">
          <SupportedCoverage />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
