import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router';
import { ArrowLeft, AlertCircle, CheckCircle, Loader2, Shield, Star, Users, Zap, Bell, Smartphone, Mail, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@getmocha/users-service/react';
import EmailVerificationPrompt from '@/react-app/components/EmailVerificationPrompt';

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, redirectToLogin, isPending } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [authMethod, setAuthMethod] = useState<'google' | 'email'>('google');
  const [showPassword, setShowPassword] = useState(false);
  const [showVerificationPrompt, setShowVerificationPrompt] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState<string | null>(null);

  // Email/Password form data
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // Handle auth callback errors and success messages
  useEffect(() => {
    const error = searchParams.get('error');
    const verified = searchParams.get('verified');
    
    if (verified === 'true') {
      // Show success message for email verification
      setError(null);
    } else if (error) {
      switch (error) {
        case 'auth_failed':
          setError('Authentication failed. Please try again.');
          break;
        case 'no_code':
          setError('No authorization code received. Please try again.');
          break;
        case 'session_failed':
          setError('Failed to create session. Please try again.');
          break;
        case 'network':
          setError('Network error. Please check your connection and try again.');
          break;
        default:
          setError('An error occurred during sign in. Please try again.');
      }
    }
  }, [searchParams]);

  // Redirect if already logged in
  useEffect(() => {
    if (user && !isPending) {
      navigate('/dashboard');
    }
  }, [user, isPending, navigate]);

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Clear any pending registration data for sign-in
      localStorage.removeItem('pendingRole');
      localStorage.removeItem('pendingAgentCode');
      
      await redirectToLogin();
    } catch (error: any) {
      console.error('Login error:', error);
      setError('Failed to initiate sign in. Please try again.');
      setIsLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Validate required fields
    if (!formData.email || !formData.password) {
      setError('Please enter both email and password');
      setIsLoading(false);
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Successful login - redirect to dashboard
        navigate('/dashboard');
      } else {
        if (data.code === 'EMAIL_NOT_VERIFIED') {
          // Show email verification prompt
          setVerificationEmail(data.email || formData.email);
          setShowVerificationPrompt(true);
        } else {
          setError(data.error || 'Login failed. Please try again.');
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (isPending) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full opacity-20 animate-pulse"></div>
            <img 
              src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png" 
              alt="TicketScoutie" 
              className="relative w-16 h-16 object-contain mx-auto mb-4"
            />
          </div>
          <Loader2 className="h-8 w-8 animate-spin text-emerald-600 mx-auto mb-4" />
          <p className="text-gray-600">Checking authentication status...</p>
        </div>
      </div>
    );
  }

  if (showVerificationPrompt && verificationEmail) {
    return <EmailVerificationPrompt email={verificationEmail} onClose={() => setShowVerificationPrompt(false)} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="max-w-5xl w-full grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Features & Branding */}
        <div className="hidden lg:block">
          <div className="max-w-md">
            <div className="mb-8">
              <Link to="/" className="inline-block hover:opacity-80 transition-opacity">
                <img 
                  src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png" 
                  alt="TicketScoutie" 
                  className="h-12 object-contain"
                />
              </Link>
            </div>
            
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-6 leading-tight">
              Welcome Back to TicketScoutie
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Your intelligent football ticket tracking companion is ready to help you secure the best seats for your favourite matches.
            </p>

            {/* Social Proof */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-emerald-100">
                <div className="text-2xl font-bold text-emerald-600 mb-1">50k+</div>
                <div className="text-sm text-gray-600">Active Users</div>
              </div>
              <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-teal-100">
                <div className="text-2xl font-bold text-teal-600 mb-1">1M+</div>
                <div className="text-sm text-gray-600">Tickets Tracked</div>
              </div>
            </div>

            {/* Key Features */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <Bell className="h-5 w-5 text-emerald-600" />
                </div>
                <span className="text-gray-700">Real-time ticket availability alerts</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-teal-100 p-2 rounded-lg">
                  <Zap className="h-5 w-5 text-teal-600" />
                </div>
                <span className="text-gray-700">Automated ticket purchasing (Pro plans)</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Shield className="h-5 w-5 text-blue-600" />
                </div>
                <span className="text-gray-700">Bank-level security and encryption</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <span className="text-gray-700">Trusted by 50,000+ football fans</span>
              </div>
            </div>

            {/* Testimonial */}
            <div className="mt-8 p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200">
              <div className="flex items-center mb-3">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-gray-600 ml-2">5.0 average rating</span>
              </div>
              <p className="text-sm text-gray-700 italic mb-3">
                "TicketScoutie helped me secure tickets to the Champions League final that were sold out everywhere else!"
              </p>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-emerald-200 rounded-full flex items-center justify-center mr-3">
                  <Users className="h-4 w-4 text-emerald-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Sarah M., Manchester</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="max-w-md w-full mx-auto">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/30 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 px-8 py-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/10 to-transparent"></div>
              <div className="relative flex items-center mb-4">
                <Link 
                  to="/" 
                  className="text-white/80 hover:text-white transition-all duration-200 mr-4 hover:scale-110 group"
                  aria-label="Back to homepage"
                >
                  <ArrowLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
                </Link>
                <div className="flex items-center">
                  <img 
                    src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png" 
                    alt="TicketScoutie" 
                    className="w-8 h-8 object-contain mr-3 brightness-0 invert opacity-90"
                  />
                  <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
                </div>
              </div>
              <p className="relative text-emerald-100 text-sm leading-relaxed">
                Sign in to your TicketScoutie account to manage alerts and track your favourite matches
              </p>
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Success Messages */}
              {searchParams.get('registered') === 'true' && (
                <div className="flex items-center p-4 bg-green-50 border border-green-200 rounded-xl mb-6 animate-slideIn">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                  <div className="text-sm text-green-700">
                    <p className="font-semibold">Registration successful!</p>
                    <p>Please sign in to access your account.</p>
                  </div>
                </div>
              )}
              
              {searchParams.get('verified') === 'true' && (
                <div className="flex items-center p-4 bg-emerald-50 border border-emerald-200 rounded-xl mb-6 animate-slideIn">
                  <CheckCircle className="h-5 w-5 text-emerald-600 mr-3 flex-shrink-0" />
                  <div className="text-sm text-emerald-700">
                    <p className="font-semibold">Email verified successfully!</p>
                    <p>You can now sign in to your account.</p>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="flex items-center p-4 bg-red-50 border border-red-200 rounded-xl mb-6 animate-slideIn">
                  <AlertCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              )}

              {/* Sign In Options */}
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Sign In to TicketScoutie</h3>
                  <p className="text-gray-600 text-sm">
                    Access your personalised ticket alerts and match tracking
                  </p>
                </div>

                {/* Authentication Method Selection */}
                <div className="flex bg-gray-100 rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => setAuthMethod('google')}
                    className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      authMethod === 'google'
                        ? 'bg-white text-emerald-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    Google Account
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMethod('email')}
                    className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      authMethod === 'email'
                        ? 'bg-white text-emerald-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    Email & Password
                  </button>
                </div>

                {authMethod === 'google' ? (
                  /* Google Sign In */
                  <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-200 rounded-3xl p-8 shadow-lg">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-indigo-100 px-4 py-2 rounded-full mb-4">
                        <svg className="h-5 w-5 text-blue-600 mr-2" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        <span className="text-sm font-semibold text-blue-700">Quick & Secure Sign In</span>
                      </div>
                      <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3">
                        Sign In with Google
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed max-w-md mx-auto">
                        Use your Google account to quickly and securely access TicketScoutie. No need to remember another password.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <button
                        onClick={handleGoogleSignIn}
                        disabled={isLoading}
                        className="w-full flex items-center justify-center px-6 py-4 bg-white border-2 border-blue-300 rounded-2xl shadow-lg text-gray-700 hover:bg-blue-50 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-xl group"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="h-6 w-6 animate-spin mr-3" />
                            Signing in with Google...
                          </>
                        ) : (
                          <>
                            <svg className="h-6 w-6 mr-3 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                            </svg>
                            <span className="font-semibold text-lg">
                              Continue with Google
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Email/Password Sign In Form */
                  <form onSubmit={handleEmailLogin} className="bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 border-2 border-emerald-200 rounded-3xl p-8 shadow-lg space-y-6">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-teal-100 px-4 py-2 rounded-full mb-4">
                        <Mail className="h-5 w-5 text-emerald-600 mr-2" />
                        <span className="text-sm font-semibold text-emerald-700">Email Sign In</span>
                      </div>
                      <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-3">
                        Sign In with Email
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed max-w-md mx-auto">
                        Enter your email address and password to access your TicketScoutie account.
                      </p>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="Enter your email address"
                        required
                      />
                    </div>

                    {/* Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={(e) => handleInputChange('password', e.target.value)}
                          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                          placeholder="Enter your password"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-2xl hover:from-emerald-700 hover:to-teal-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="h-6 w-6 animate-spin mr-3" />
                          Signing In...
                        </>
                      ) : (
                        <>
                          <Mail className="h-6 w-6 mr-3" />
                          Sign In
                        </>
                      )}
                    </button>

                    {/* Forgot Password Link */}
                    <div className="text-center">
                      <Link 
                        to="/verify-email" 
                        className="text-sm text-emerald-600 hover:text-emerald-700 font-medium transition-colors hover:underline"
                      >
                        Forgot your password or need to verify email?
                      </Link>
                    </div>
                  </form>
                )}

                {/* Security & Support */}
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <div className="flex items-center mb-2">
                      <Shield className="h-4 w-4 text-blue-600 mr-2" />
                      <span className="text-sm font-semibold text-blue-800">Your Security Matters</span>
                    </div>
                    <p className="text-xs text-blue-700">
                      We use bank-level encryption and industry-standard security measures. Your account is protected with advanced security infrastructure.
                    </p>
                  </div>
                  
                  <div className="bg-gray-50 rounded-xl p-4 text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Smartphone className="h-4 w-4 text-gray-500 mr-2" />
                      <span className="text-sm font-medium text-gray-700">Need help signing in?</span>
                    </div>
                    <p className="text-xs text-gray-600 mb-3">
                      Our support team is available 24/7 to help with account access
                    </p>
                    <a 
                      href="mailto:support@ticketscoutie.com"
                      className="text-sm text-emerald-600 hover:text-emerald-700 font-medium transition-colors hover:underline"
                    >
                      support@ticketscoutie.com
                    </a>
                  </div>
                </div>

                {/* Register Link */}
                <div className="text-center pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-600">
                    Don't have an account?{' '}
                    <Link 
                      to="/register" 
                      className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors hover:underline"
                    >
                      Create one now
                    </Link>
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    Join thousands of football fans securing their dream tickets
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
