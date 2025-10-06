import { useState, useEffect, useRef, memo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { Search, Menu, X, User, LogOut, Settings, Crown, Bell, ChevronDown } from 'lucide-react';
import { useAuth } from '@getmocha/users-service/react';
import type { MochaUser } from '@/shared/types';

interface HeaderProps {
  onSearchChange?: (query: string) => void;
}

export default memo(function Header({ onSearchChange }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, isPending, redirectToLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const userMenuRef = useRef<HTMLDivElement>(null);
  const typedUser = user as MochaUser | null;

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu when location changes
  useEffect(() => {
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
  }, [location.pathname]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearchChange?.(query);
  };

  const handleSignOut = async () => {
    try {
      await fetch('/api/logout', { method: 'GET' });
      window.location.href = '/';
    } catch (error) {
      console.error('Sign out error:', error);
      // Force redirect even if API call fails
      window.location.href = '/';
    }
  };

  const handleAuthAction = () => {
    if (typedUser) {
      navigate('/dashboard');
    } else {
      redirectToLogin();
    }
  };

  const getUserDisplayName = () => {
    if (!typedUser) return '';
    return typedUser.google_user_data?.given_name || 
           typedUser.firstName || 
           typedUser.email.split('@')[0];
  };

  const getUserRole = () => {
    if (!typedUser?.role) return 'User';
    return typedUser.role.role_name;
  };

  const navigation = [
    { name: 'Home', href: '/', current: location.pathname === '/' },
    { name: 'Live Monitor', href: '/live-monitoring', current: location.pathname === '/live-monitoring' },
    { name: 'Pricing', href: '/pricing', current: location.pathname === '/pricing' },
    { name: 'Dashboard', href: '/dashboard', authRequired: true, current: location.pathname === '/dashboard' },
  ];

  const userMenuItems = [
    { icon: User, label: 'My Profile', href: '/profile' },
    { icon: Settings, label: 'Preferences', href: '/dashboard?tab=preferences' },
    { icon: Bell, label: 'Alerts', href: '/dashboard?tab=alerts' },
    { icon: Crown, label: 'My Plan', href: '/dashboard?tab=plan' },
  ];

  const isAdmin = typedUser?.role?.permissions?.includes('MANAGE_USERS') || 
                  getUserRole() === 'Admin' || 
                  getUserRole() === 'Manager';

  return (
    <header className="sticky top-0 z-50 glass-nav border-b border-white/20" role="banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link 
              to="/" 
              className="flex items-center group focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 rounded-lg"
              aria-label="Ticket Scoutie - Go to homepage"
            >
              <img 
                src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticket-scoutie-logo.png" 
                alt="Ticket Scoutie Logo" 
                className="h-10 w-10 object-contain mr-3 group-hover:scale-105 transition-transform duration-200"
                loading="eager"
                fetchPriority="high"
              />
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Ticket Scoutie
              </span>
            </Link>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <label htmlFor="desktop-search" className="sr-only">
                Search teams, leagues, or matches
              </label>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
              <input
                id="desktop-search"
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                className="glass-input pl-10 pr-4 py-2 w-full placeholder-gray-500 focus:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Search teams, leagues, or matches..."
                autoComplete="off"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    onSearchChange?.('');
                  }}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-r-lg"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4 text-gray-400 hover:text-gray-600 transition-colors" />
                </button>
              )}
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1" role="navigation">
            {navigation.map((item) => {
              if (item.authRequired && !typedUser) return null;
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                    item.current
                      ? 'text-emerald-600 bg-emerald-50 border border-emerald-200'
                      : 'text-gray-700 hover:text-emerald-600 hover:bg-white/30'
                  }`}
                  aria-current={item.current ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User Menu / Auth Button */}
          <div className="flex items-center space-x-4">
            {/* Admin Link */}
            {isAdmin && (
              <Link
                to="/admin"
                className="hidden md:flex items-center px-3 py-2 text-sm font-medium text-purple-700 hover:text-purple-800 hover:bg-purple-50 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                aria-label="Access admin panel"
              >
                <Crown className="h-4 w-4 mr-1" aria-hidden="true" />
                Admin
              </Link>
            )}

            {isPending ? (
              <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse" aria-label="Loading user data"></div>
            ) : typedUser ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-white/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                  aria-expanded={isUserMenuOpen}
                  aria-haspopup="menu"
                  aria-label={`User menu for ${getUserDisplayName()}`}
                >
                  <div className="flex items-center space-x-2">
                    {typedUser.google_user_data?.picture ? (
                      <img
                        src={typedUser.google_user_data.picture}
                        alt={`${getUserDisplayName()} profile picture`}
                        className="h-8 w-8 rounded-full object-cover border-2 border-emerald-200"
                      />
                    ) : (
                      <div className="h-8 w-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-medium" aria-hidden="true">
                          {getUserDisplayName().charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="hidden md:block text-left">
                      <div className="text-sm font-medium text-gray-900">
                        {getUserDisplayName()}
                      </div>
                      <div className="text-xs text-gray-600">
                        {getUserRole()}
                      </div>
                    </div>
                    <ChevronDown 
                      className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${
                        isUserMenuOpen ? 'rotate-180' : ''
                      }`} 
                      aria-hidden="true" 
                    />
                  </div>
                </button>

                {/* User Dropdown Menu */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 glass-card rounded-2xl shadow-xl border border-white/20 overflow-hidden z-50">
                    {/* User Info Header */}
                    <div className="px-4 py-3 bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100">
                      <div className="flex items-center space-x-3">
                        {typedUser.google_user_data?.picture ? (
                          <img
                            src={typedUser.google_user_data.picture}
                            alt={`${getUserDisplayName()} profile picture`}
                            className="h-10 w-10 rounded-full object-cover border-2 border-emerald-200"
                          />
                        ) : (
                          <div className="h-10 w-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-medium" aria-hidden="true">
                              {getUserDisplayName().charAt(0).toUpperCase()}
                            </span>
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 truncate">
                            {getUserDisplayName()}
                          </div>
                          <div className="text-sm text-gray-600 truncate">
                            {typedUser.email}
                          </div>
                          <div className="text-xs text-emerald-600 font-medium">
                            {getUserRole()}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Menu Items */}
                    <div className="py-2" role="menu">
                      {userMenuItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.label}
                            to={item.href}
                            className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors focus:outline-none focus:bg-emerald-50 focus:text-emerald-700"
                            onClick={() => setIsUserMenuOpen(false)}
                            role="menuitem"
                          >
                            <Icon className="h-4 w-4 mr-3 text-gray-500" aria-hidden="true" />
                            {item.label}
                          </Link>
                        );
                      })}
                      
                      {isAdmin && (
                        <Link
                          to="/admin"
                          className="flex items-center px-4 py-3 text-sm text-purple-700 hover:bg-purple-50 hover:text-purple-800 transition-colors border-t border-gray-100 focus:outline-none focus:bg-purple-50 focus:text-purple-800"
                          onClick={() => setIsUserMenuOpen(false)}
                          role="menuitem"
                        >
                          <Crown className="h-4 w-4 mr-3 text-purple-600" aria-hidden="true" />
                          Admin Panel
                        </Link>
                      )}

                      <button
                        onClick={() => {
                          handleSignOut();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full flex items-center px-4 py-3 text-sm text-red-700 hover:bg-red-50 hover:text-red-800 transition-colors border-t border-gray-100 focus:outline-none focus:bg-red-50 focus:text-red-800"
                        role="menuitem"
                      >
                        <LogOut className="h-4 w-4 mr-3 text-red-600" aria-hidden="true" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-emerald-600 font-medium hover:text-emerald-700 transition-colors hover:bg-emerald-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/30 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
              aria-expanded={isMenuOpen}
              aria-label="Toggle mobile menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-gray-700" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6 text-gray-700" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <label htmlFor="mobile-search" className="sr-only">
              Search teams, leagues, or matches
            </label>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
            </div>
            <input
              id="mobile-search"
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              className="glass-input pl-10 pr-4 py-2 w-full placeholder-gray-500 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              placeholder="Search teams, leagues, or matches..."
              autoComplete="off"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  onSearchChange?.('');
                }}
                className="absolute inset-y-0 right-0 pr-3 flex items-center focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-r-lg"
                aria-label="Clear search"
              >
                <X className="h-4 w-4 text-gray-400" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-white/20" role="navigation">
          <div className="px-4 py-4 space-y-2">
            {navigation.map((item) => {
              if (item.authRequired && !typedUser) return null;
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3 py-2 text-base font-medium rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                    item.current
                      ? 'text-emerald-600 bg-emerald-50 border border-emerald-200'
                      : 'text-gray-700 hover:text-emerald-600 hover:bg-white/30'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={item.current ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              );
            })}

            {isAdmin && (
              <Link
                to="/admin"
                className="flex items-center px-3 py-2 text-base font-medium text-purple-700 hover:text-purple-800 hover:bg-purple-50 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <Crown className="h-5 w-5 mr-2" aria-hidden="true" />
                Admin Panel
              </Link>
            )}

            {!typedUser && (
              <div className="pt-2 border-t border-gray-200 space-y-2">
                <Link
                  to="/register"
                  className="block px-3 py-2 text-base font-medium text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get Started
                </Link>
                <button
                  onClick={() => {
                    handleAuthAction();
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-base font-medium text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                  Sign In
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
});
