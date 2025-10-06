import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@getmocha/users-service/react';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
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
  
  Globe,
  Target,
  Sparkles,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  RefreshCw
} from 'lucide-react';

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

export default function Home() {
  const navigate = useNavigate();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [heroAnimated, setHeroAnimated] = useState(false);
  const { user, redirectToLogin } = useAuth();

  // Trigger hero animation on mount
  useEffect(() => {
    const timer = setTimeout(() => setHeroAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    loadMatches();
  }, []);

  const loadMatches = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/matches');
      if (!response.ok) {
        throw new Error(`Failed to load matches (${response.status})`);
      }
      
      const data = await response.json();
      setMatches(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to load matches:', error);
      setError(error instanceof Error ? error.message : 'Failed to load matches. Please try again later.');
      setMatches([]);
    } finally {
      setLoading(false);
    }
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

  const stats = useMemo(() => [
    { 
      label: 'Upcoming Matches', 
      value: matches.length.toString(), 
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      gradient: 'from-blue-500 to-blue-600',
      change: matches.length > 0 ? '+Live' : 'Loading...',
      changeType: 'positive' as const,
      description: 'Actively monitored fixtures'
    },
    { 
      label: 'High Demand', 
      value: matches.filter(m => m.is_high_demand).length.toString(), 
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      gradient: 'from-orange-500 to-red-500',
      change: matches.filter(m => m.is_high_demand).length > 0 ? '+Hot' : 'None',
      changeType: matches.filter(m => m.is_high_demand).length > 0 ? 'positive' as const : 'neutral' as const,
      description: 'Sold out or limited availability'
    },
    { 
      label: 'Leagues Covered', 
      value: new Set(matches.map(m => m.league_name)).size.toString(), 
      icon: Users,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      gradient: 'from-emerald-500 to-teal-500',
      change: '+28',
      changeType: 'positive' as const,
      description: 'Major football competitions'
    }
  ], [matches]);

  const features = [
    {
      icon: Bell,
      title: 'Smart Alerts',
      description: 'Get notified instantly when tickets become available for your favourite teams via email, SMS, or push notifications.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      gradient: 'from-blue-500 to-blue-600',
      benefits: ['Real-time notifications', 'Custom alert preferences', 'Multi-channel delivery']
    },
    {
      icon: Shield,
      title: 'Official Sources Only',
      description: 'Monitor 16+ verified platforms including Ticketmaster, UEFA, and official club stores for legitimate tickets.',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      gradient: 'from-emerald-500 to-teal-500',
      benefits: ['Verified platforms only', 'No fake tickets', 'Secure purchasing']
    },
    {
      icon: Target,
      title: 'Price Intelligence',
      description: 'Track price changes across platforms with AI-powered analysis. Get alerts when prices drop below your threshold.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      gradient: 'from-purple-500 to-purple-600',
      benefits: ['AI price prediction', 'Custom thresholds', 'Historical trends']
    },
    {
      icon: Zap,
      title: 'Auto Purchase',
      description: 'Premium feature: Automatically secure tickets when they match your criteria with advanced queue bypass.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      gradient: 'from-orange-500 to-red-500',
      benefits: ['Queue bypass technology', 'Instant checkout', 'Success guarantee']
    }
  ];

  const trustIndicators = [
    { icon: Shield, text: '50k+ fans trust us', color: 'text-emerald-500' },
    { icon: Star, text: '4.9/5 average rating', color: 'text-yellow-500' },
    { icon: Globe, text: '16+ platforms monitored', color: 'text-blue-500' },
    { icon: CheckCircle, text: 'SSL encrypted & secure', color: 'text-green-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <Header />
      
      <main className="relative overflow-hidden">
        {/* Enhanced Hero Section */}
        <section className="relative py-16 sm:py-20 lg:py-24">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-teal-400/10 to-emerald-400/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              {/* Logo and Brand */}
              <div className={`flex items-center justify-center mb-8 transition-all duration-1000 ${heroAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-emerald-600/20 to-teal-600/20 rounded-full blur opacity-60 group-hover:opacity-80 transition duration-1000 animate-pulse"></div>
                  <img 
                    src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticket-scoutie-logo.png"
                    alt="Ticket Scoutie - Football Ticket Monitoring Service Logo"
                    className="relative w-20 h-20 sm:w-24 sm:h-24 object-contain mr-4 group-hover:scale-110 transition-transform duration-500"
                    loading="eager"
                  />
                </div>
                <div className="text-left">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 tracking-tight">
                    Ticket Scoutie
                  </h1>
                  <p className="text-sm sm:text-base lg:text-lg text-emerald-600 font-semibold tracking-wider uppercase mt-1">
                    Smart Ticket Monitoring
                  </p>
                </div>
              </div>

              {/* Main Headline */}
              <div className={`space-y-6 max-w-4xl mx-auto transition-all duration-1000 delay-300 ${heroAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-gray-900 leading-tight">
                  Never Miss Your 
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                    Favourite Match
                  </span>
                </h2>
                
                <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Intelligent monitoring across <span className="font-bold text-emerald-600">16+ platforms</span> for Premier League, Champions League, 
                  and European matches. <span className="font-bold text-gray-900">Get instant alerts</span> and never miss out again.
                </p>

                {/* Trust Indicators */}
                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-4">
                  {trustIndicators.map((indicator, index) => {
                    const Icon = indicator.icon;
                    return (
                      <div key={index} className="flex items-center space-x-2 text-sm sm:text-base text-gray-600">
                        <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${indicator.color}`} />
                        <span className="font-medium">{indicator.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 transition-all duration-1000 delay-500 ${heroAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <button
                  onClick={handleGetStarted}
                  className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-lg font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-500/30 transform hover:-translate-y-1"
                  aria-label={user ? 'Go to Dashboard' : 'Start Free Trial'}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 to-teal-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Sparkles className="relative h-5 w-5 mr-2 group-hover:animate-pulse" />
                  <span className="relative">{user ? 'Go to Dashboard' : 'Start Free Trial'}</span>
                  <ArrowRight className="relative h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button 
                  className="group inline-flex items-center px-6 py-4 bg-white/80 backdrop-blur-sm border-2 border-gray-200 text-gray-700 text-lg font-semibold rounded-2xl hover:bg-white hover:border-emerald-300 hover:text-emerald-700 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gray-500/20 shadow-lg hover:shadow-xl"
                  aria-label="View Platform Coverage"
                >
                  <PlayCircle className="h-5 w-5 mr-2 text-emerald-600 group-hover:scale-110 transition-transform" />
                  View Coverage
                </button>
              </div>

              {/* Sign In Prompt */}
              {!user && (
                <div className={`text-center pt-6 transition-all duration-1000 delay-700 ${heroAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                  <p className="text-gray-600 text-sm mb-3">
                    Already have an account?
                  </p>
                  <button
                    onClick={handleSignIn}
                    className="inline-flex items-center px-4 py-2 text-emerald-600 hover:text-emerald-700 font-semibold text-sm border border-emerald-200 hover:border-emerald-300 rounded-lg hover:bg-emerald-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 group"
                  >
                    Sign In
                    <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Enhanced Stats Section */}
          <section className="py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="group relative">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                    <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 hover:scale-105 transition-all duration-300 border border-white/20 shadow-lg">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient} text-white group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className={`text-xs font-bold px-2 py-1 rounded-full ${
                          stat.changeType === 'positive' 
                            ? 'bg-green-100 text-green-800' 
                            : stat.changeType === 'neutral'
                            ? 'bg-gray-100 text-gray-600'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {stat.change}
                        </div>
                      </div>
                      <div>
                        <p className="text-3xl font-black text-gray-900 group-hover:text-emerald-600 transition-colors mb-2">
                          {loading ? '...' : stat.value}
                        </p>
                        <p className="text-sm text-gray-600 font-semibold mb-1">{stat.label}</p>
                        <p className="text-xs text-gray-500">{stat.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Enhanced Features Grid */}
          <section className="py-12">
            <div className="text-center mb-12">
              <h3 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
                Everything You Need to Never Miss Out
              </h3>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Powered by advanced technology and trusted by thousands of football fans across the UK and Europe
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="group relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-gray-200 to-gray-300 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                    <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 h-full hover:scale-102 transition-all duration-300 border border-white/20 shadow-lg">
                      <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl`}>
                        <Icon className="h-8 w-8" />
                      </div>
                      <h4 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-emerald-600 transition-colors">
                        {feature.title}
                      </h4>
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {feature.description}
                      </p>
                      <div className="space-y-2">
                        {feature.benefits.map((benefit, benefitIndex) => (
                          <div key={benefitIndex} className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 flex-shrink-0" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Live Matches Preview */}
          <section className="py-12">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Live Match Monitoring
              </h3>
              <p className="text-gray-600">
                Real-time ticket availability across all major platforms
              </p>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="relative mb-6">
                  <Loader2 className="h-16 w-16 animate-spin text-emerald-600" />
                  <div className="absolute inset-0 h-16 w-16 border-4 border-emerald-200 rounded-full animate-pulse"></div>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Loading Matches</h4>
                <p className="text-gray-600">Fetching the latest fixtures and availability...</p>
              </div>
            ) : error ? (
              <div className="text-center py-20">
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 max-w-lg mx-auto border border-red-200 shadow-lg">
                  <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <AlertCircle className="h-10 w-10 text-red-600" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-4">Unable to Load Matches</h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">{error}</p>
                  <button
                    onClick={loadMatches}
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Retrying...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Try Again
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {matches.slice(0, 6).map((match) => (
                  <div key={match.id} className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        {match.home_team_logo && (
                          <img 
                            src={match.home_team_logo} 
                            alt={`${match.home_team_name} logo`}
                            className="w-8 h-8 object-contain"
                          />
                        )}
                        <span className="font-semibold text-gray-900">{match.home_team_name}</span>
                      </div>
                      <span className="text-gray-500 font-bold">vs</span>
                      <div className="flex items-center space-x-3">
                        <span className="font-semibold text-gray-900">{match.away_team_name}</span>
                        {match.away_team_logo && (
                          <img 
                            src={match.away_team_logo} 
                            alt={`${match.away_team_name} logo`}
                            className="w-8 h-8 object-contain"
                          />
                        )}
                      </div>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        {new Date(match.match_date).toLocaleDateString('en-GB', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                      <div className="flex items-center">
                        <Globe className="h-4 w-4 mr-2" />
                        {match.league_name}
                      </div>
                      {match.venue && (
                        <div className="flex items-center">
                          <Target className="h-4 w-4 mr-2" />
                          {match.venue}
                        </div>
                      )}
                    </div>
                    {match.is_high_demand && (
                      <div className="mt-3 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        High Demand
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="text-center">
              <button
                onClick={handleGetStarted}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 shadow-lg hover:shadow-xl"
              >
                View All Matches
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
