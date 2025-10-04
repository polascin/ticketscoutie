import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router';
import { Mail, Lock, User, Shield, Eye, EyeOff, CheckCircle, AlertCircle, ArrowLeft, Check, X, Star, Users, Zap, Bell, Loader2 } from 'lucide-react';
import { useAuth } from '@getmocha/users-service/react';

interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  role: 'customer' | 'agent';
  agentCode?: string;
  acceptTerms: boolean;
  acceptDisclaimer: boolean;
  acceptDataProcessing: boolean;
  acceptCookiePolicy: boolean;
}

interface PasswordStrength {
  score: number;
  feedback: string[];
  color: string;
  label: string;
}

export default function Register() {
  const navigate = useNavigate();
  const { user, isPending, redirectToLogin } = useAuth();
  const [formData, setFormData] = useState<RegisterFormData>({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    role: 'customer',
    acceptTerms: false,
    acceptDisclaimer: false,
    acceptDataProcessing: false,
    acceptCookiePolicy: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const [registrationMethod, setRegistrationMethod] = useState<'email' | 'google'>('email');
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>({
    score: 0,
    feedback: [],
    color: 'bg-gray-200',
    label: 'Enter password'
  });

  const calculatePasswordStrength = (password: string): PasswordStrength => {
    if (!password) {
      return {
        score: 0,
        feedback: [],
        color: 'bg-gray-200',
        label: 'Enter password'
      };
    }

    let score = 0;
    const feedback: string[] = [];

    if (password.length >= 8) {
      score += 1;
    } else {
      feedback.push('At least 8 characters');
    }

    if (/[a-z]/.test(password)) {
      score += 1;
    } else {
      feedback.push('One lowercase letter');
    }

    if (/[A-Z]/.test(password)) {
      score += 1;
    } else {
      feedback.push('One uppercase letter');
    }

    if (/\d/.test(password)) {
      score += 1;
    } else {
      feedback.push('One number');
    }

    if (/[^A-Za-z0-9]/.test(password)) {
      score += 1;
      feedback.splice(feedback.indexOf('One special character'), 1);
    } else {
      feedback.push('One special character');
    }

    const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500'];
    const labels = ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'];

    return {
      score,
      feedback,
      color: colors[score] || 'bg-gray-200',
      label: labels[score] || 'Enter password'
    };
  };

  useEffect(() => {
    setPasswordStrength(calculatePasswordStrength(formData.password));
  }, [formData.password]);

  // Redirect if already logged in
  useEffect(() => {
    if (user && !isPending) {
      navigate('/dashboard');
    }
  }, [user, isPending, navigate]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (passwordStrength.score < 3) {
      newErrors.password = 'Please choose a stronger password';
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Name validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (formData.lastName.trim().length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters';
    }

    // Agent code validation
    if (formData.role === 'agent' && !formData.agentCode?.trim()) {
      newErrors.agentCode = 'Agent access code is required';
    }

    // Legal agreements validation
    if (!formData.acceptTerms) {
      newErrors.acceptTerms = 'You must accept the Terms of Service';
    }
    
    if (!formData.acceptDisclaimer) {
      newErrors.acceptDisclaimer = 'You must accept the Disclaimer';
    }
    
    if (!formData.acceptDataProcessing) {
      newErrors.acceptDataProcessing = 'You must accept the Data Processing Agreement';
    }
    
    if (!formData.acceptCookiePolicy) {
      newErrors.acceptCookiePolicy = 'You must accept the Cookie Policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setErrors({ general: data.error || 'Registration failed. Please try again.' });
        }
        return;
      }

      // Check if email verification is required
      if (data.verification_required) {
        navigate(`/verify-email?email=${encodeURIComponent(data.email)}`);
      } else {
        setSuccess(true);
        setTimeout(() => {
          navigate('/login?registered=true');
        }, 3000);
      }
    } catch (error) {
      console.error('Registration error:', error);
      setErrors({ general: 'Network error. Please check your connection and try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegistration = async () => {
    try {
      setGoogleLoading(true);
      setErrors({});
      
      // For Google registration, we use the same OAuth flow as login
      // The Mocha Users Service will create the account automatically if it doesn't exist
      await redirectToLogin();
    } catch (error: any) {
      console.error('Google registration error:', error);
      setErrors({ general: 'Failed to initiate Google registration. Please try again.' });
      setGoogleLoading(false);
    }
  };

  const updateField = (field: keyof RegisterFormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear field error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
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
          <p className="text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full glass-card rounded-3xl shadow-2xl p-8 text-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full opacity-20 animate-pulse"></div>
            <CheckCircle className="relative h-20 w-20 text-emerald-600 mx-auto animate-bounce" />
          </div>
          <div className="mb-6">
            <img 
              src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo.png" 
              alt="TicketScoutie" 
              className="w-16 h-16 object-contain mx-auto mb-4"
            />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">
            Welcome to TicketScoutie!
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Your account has been created successfully. You can now access all the features of TicketScoutie and start tracking your favourite matches.
          </p>
          <div className="flex items-center justify-center space-x-2 text-emerald-600 mb-4">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-emerald-600 border-t-transparent"></div>
            <p className="text-sm font-medium">Redirecting to sign in page...</p>
          </div>
          <p className="text-xs text-gray-500">
            You'll be redirected automatically, or{' '}
            <Link to="/login" className="text-emerald-600 hover:text-emerald-700 font-medium underline">
              click here to sign in now
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-8 items-start">
        {/* Left Side - Features & Social Proof */}
        <div className="hidden lg:block sticky top-8">
          <div className="max-w-md">
            <div className="mb-8">
              <img 
                src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-horizontal.png" 
                alt="TicketScoutie" 
                className="h-12 object-contain"
              />
            </div>
            
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-6 leading-tight">
              Join TicketScoutie Today
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join over 50,000 football fans who never miss out on their favourite matches thanks to TicketScoutie's intelligent tracking system.
            </p>

            {/* Social Proof */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-emerald-100">
                <div className="text-2xl font-bold text-emerald-600 mb-1">50k+</div>
                <div className="text-sm text-gray-600">Happy Users</div>
              </div>
              <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-teal-100">
                <div className="text-2xl font-bold text-teal-600 mb-1">98%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
            </div>

            {/* Key Features */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="bg-emerald-100 p-2 rounded-lg">
                  <Bell className="h-5 w-5 text-emerald-600" />
                </div>
                <span className="text-gray-700">Instant alerts when tickets become available</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-teal-100 p-2 rounded-lg">
                  <Zap className="h-5 w-5 text-teal-600" />
                </div>
                <span className="text-gray-700">Smart price tracking and drop notifications</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Shield className="h-5 w-5 text-blue-600" />
                </div>
                <span className="text-gray-700">Automated purchasing for Pro subscribers</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <span className="text-gray-700">Coverage across all major UK & European leagues</span>
              </div>
            </div>

            {/* Testimonials */}
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200">
                <div className="flex items-center mb-2">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">Manchester United fan</span>
                </div>
                <p className="text-sm text-gray-700 italic">
                  "Got my Old Trafford season ticket thanks to TicketScoutie's alerts. Game changer!"
                </p>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl border border-teal-200">
                <div className="flex items-center mb-2">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">Liverpool supporter</span>
                </div>
                <p className="text-sm text-gray-700 italic">
                  "The automated purchasing feature saved me from missing the Champions League final!"
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <div className="max-w-lg w-full mx-auto lg:mx-0">
          <div className="glass-card rounded-3xl shadow-2xl overflow-hidden">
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
                    src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo.png" 
                    alt="TicketScoutie" 
                    className="w-8 h-8 object-contain mr-3 brightness-0 invert opacity-90"
                  />
                  <h2 className="text-2xl font-bold text-white">Join TicketScoutie</h2>
                </div>
              </div>
              <p className="relative text-emerald-100 text-sm leading-relaxed">
                Create your account to start tracking tickets and never miss out on your favourite matches
              </p>
            </div>

            {/* Form */}
            <div className="p-8">
              {/* General Error */}
              {errors.general && (
                <div className="flex items-center p-4 bg-red-50 border border-red-200 rounded-xl animate-slideIn mb-6">
                  <AlertCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0" />
                  <p className="text-sm text-red-700">{errors.general}</p>
                </div>
              )}

              {/* Registration Options */}
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Join TicketScoutie Today</h3>
                  <p className="text-gray-600 text-sm">
                    Create your account to start tracking tickets and never miss your favourite matches
                  </p>
                </div>

                {/* Registration Method Toggle */}
                <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
                  <button
                    type="button"
                    onClick={() => setRegistrationMethod('email')}
                    className={`flex-1 flex items-center justify-center px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      registrationMethod === 'email'
                        ? 'bg-white text-emerald-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Email Registration
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegistrationMethod('google')}
                    className={`flex-1 flex items-center justify-center px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      registrationMethod === 'google'
                        ? 'bg-white text-emerald-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Google Registration
                  </button>
                </div>

                {/* Google Registration */}
                {registrationMethod === 'google' && (
                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-200 rounded-3xl p-8 shadow-lg">
                      <div className="text-center mb-6">
                        <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-indigo-100 px-4 py-2 rounded-full mb-4">
                          <svg className="h-5 w-5 text-blue-600 mr-2" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                          </svg>
                          <span className="text-sm font-semibold text-blue-700">Quick & Secure Registration</span>
                        </div>
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3">
                          Register with Google
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed max-w-md mx-auto">
                          Create your TicketScoutie account instantly using your Google account. Quick, secure, and no passwords to remember.
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-blue-200">
                          <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                            <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                            What happens when you register with Google:
                          </h4>
                          <ul className="space-y-2 text-sm text-gray-700">
                            <li className="flex items-center">
                              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                              Instant account creation using your Google profile
                            </li>
                            <li className="flex items-center">
                              <div className="w-2 h-2 bg-green-500 rounded-full mr-3 flex-shrink-0"></div>
                              Automatic email verification (no verification emails needed)
                            </li>
                            <li className="flex items-center">
                              <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 flex-shrink-0"></div>
                              Secure authentication managed by Google
                            </li>
                            <li className="flex items-center">
                              <div className="w-2 h-2 bg-teal-500 rounded-full mr-3 flex-shrink-0"></div>
                              Immediate access to all TicketScoutie features
                            </li>
                          </ul>
                        </div>

                        <button
                          onClick={handleGoogleRegistration}
                          disabled={googleLoading}
                          className="w-full flex items-center justify-center px-6 py-4 bg-white border-2 border-blue-300 rounded-2xl shadow-lg text-gray-700 hover:bg-blue-50 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-xl group"
                        >
                          {googleLoading ? (
                            <>
                              <Loader2 className="h-6 w-6 animate-spin mr-3" />
                              Creating your account...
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

                        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                          <div className="flex items-start">
                            <Shield className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
                            <div>
                              <h4 className="text-sm font-semibold text-yellow-800 mb-2">
                                Privacy & Security
                              </h4>
                              <p className="text-sm text-yellow-700">
                                TicketScoutie only accesses your basic Google profile information (name, email, profile picture). We never access your Gmail, files, or other Google services. Your data is protected according to our Privacy Policy.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Email Registration Form */}
                {registrationMethod === 'email' && (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Account Type Selection */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-4">Choose Account Type</label>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => updateField('role', 'customer')}
                          className={`group p-6 rounded-2xl border-2 transition-all duration-300 text-left hover:shadow-lg ${
                            formData.role === 'customer'
                              ? 'border-emerald-500 bg-gradient-to-r from-emerald-50 to-teal-50 shadow-md'
                              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          <div className={`p-2 rounded-xl w-fit mb-3 transition-colors ${
                            formData.role === 'customer' ? 'bg-emerald-100' : 'bg-gray-100 group-hover:bg-gray-200'
                          }`}>
                            <User className={`h-5 w-5 ${formData.role === 'customer' ? 'text-emerald-600' : 'text-gray-500'}`} />
                          </div>
                          <div className="text-sm font-semibold text-gray-900">Customer</div>
                          <div className="text-xs text-gray-600 mt-1">Standard user account with ticket tracking</div>
                        </button>
                        
                        <button
                          type="button"
                          onClick={() => updateField('role', 'agent')}
                          className={`group p-6 rounded-2xl border-2 transition-all duration-300 text-left hover:shadow-lg ${
                            formData.role === 'agent'
                              ? 'border-emerald-500 bg-gradient-to-r from-emerald-50 to-teal-50 shadow-md'
                              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          <div className={`p-2 rounded-xl w-fit mb-3 transition-colors ${
                            formData.role === 'agent' ? 'bg-emerald-100' : 'bg-gray-100 group-hover:bg-gray-200'
                          }`}>
                            <Shield className={`h-5 w-5 ${formData.role === 'agent' ? 'text-emerald-600' : 'text-gray-500'}`} />
                          </div>
                          <div className="text-sm font-semibold text-gray-900">Agent</div>
                          <div className="text-xs text-gray-600 mt-1">Extended access and permissions</div>
                        </button>
                      </div>
                    </div>

                    {/* Name Fields */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                        <input
                          type="text"
                          value={formData.firstName}
                          onChange={(e) => updateField('firstName', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
                            errors.firstName ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                          }`}
                          placeholder="John"
                        />
                        {errors.firstName && (
                          <p className="text-xs text-red-600 mt-2 flex items-center">
                            <X className="h-3 w-3 mr-1" />
                            {errors.firstName}
                          </p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                        <input
                          type="text"
                          value={formData.lastName}
                          onChange={(e) => updateField('lastName', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
                            errors.lastName ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                          }`}
                          placeholder="Doe"
                        />
                        {errors.lastName && (
                          <p className="text-xs text-red-600 mt-2 flex items-center">
                            <X className="h-3 w-3 mr-1" />
                            {errors.lastName}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          className={`w-full pl-12 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
                            errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                          }`}
                          placeholder="john@example.com"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-xs text-red-600 mt-2 flex items-center">
                          <X className="h-3 w-3 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Password with Strength Indicator */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={formData.password}
                          onChange={(e) => updateField('password', e.target.value)}
                          className={`w-full pl-12 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
                            errors.password ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                          }`}
                          placeholder="Create a strong password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                      
                      {/* Password Strength Indicator */}
                      {formData.password && (
                        <div className="mt-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-medium text-gray-700">{passwordStrength.label}</span>
                            <span className="text-xs text-gray-500">{passwordStrength.score}/5</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                            <div 
                              className={`h-2 rounded-full transition-all duration-300 ${passwordStrength.color}`}
                              style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                            ></div>
                          </div>
                          {passwordStrength.feedback.length > 0 && (
                            <div className="space-y-1">
                              {passwordStrength.feedback.map((item, index) => (
                                <div key={index} className="flex items-center text-xs text-gray-600">
                                  <X className="h-3 w-3 text-gray-400 mr-2" />
                                  {item}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                      
                      {errors.password && (
                        <p className="text-xs text-red-600 mt-2 flex items-center">
                          <X className="h-3 w-3 mr-1" />
                          {errors.password}
                        </p>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={formData.confirmPassword}
                          onChange={(e) => updateField('confirmPassword', e.target.value)}
                          className={`w-full pl-12 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
                            errors.confirmPassword ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                          }`}
                          placeholder="Confirm your password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                        {formData.confirmPassword && formData.password === formData.confirmPassword && (
                          <div className="absolute right-12 top-1/2 transform -translate-y-1/2">
                            <Check className="h-5 w-5 text-emerald-500" />
                          </div>
                        )}
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-xs text-red-600 mt-2 flex items-center">
                          <X className="h-3 w-3 mr-1" />
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    {/* Agent Code (conditional) */}
                    {formData.role === 'agent' && (
                      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Agent Access Code</label>
                        <input
                          type="text"
                          value={formData.agentCode || ''}
                          onChange={(e) => updateField('agentCode', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                            errors.agentCode ? 'border-red-300 bg-red-50' : 'border-gray-300 hover:border-gray-400'
                          }`}
                          placeholder="Enter agent access code"
                        />
                        {errors.agentCode && (
                          <p className="text-xs text-red-600 mt-2 flex items-center">
                            <X className="h-3 w-3 mr-1" />
                            {errors.agentCode}
                          </p>
                        )}
                        <p className="text-xs text-blue-600 mt-2 flex items-center">
                          <Shield className="h-3 w-3 mr-1" />
                          Contact your administrator for an agent access code
                        </p>
                      </div>
                    )}

                    {/* Legal Agreements */}
                    <div className="space-y-4">
                      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                        <h4 className="font-semibold text-yellow-800 mb-2 flex items-center">
                          <Shield className="h-4 w-4 mr-2" />
                          Required Legal Agreements
                        </h4>
                        <p className="text-yellow-700 text-sm mb-3">
                          To use TicketScoutie, you must read and accept all of the following legal documents:
                        </p>
                        
                        <div className="space-y-3">
                          {/* Terms of Service */}
                          <label className="flex items-start space-x-3 cursor-pointer group">
                            <div className="relative">
                              <input
                                type="checkbox"
                                checked={formData.acceptTerms}
                                onChange={(e) => updateField('acceptTerms', e.target.checked)}
                                className="sr-only"
                              />
                              <div className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                                formData.acceptTerms 
                                  ? 'bg-emerald-500 border-emerald-500' 
                                  : errors.acceptTerms 
                                    ? 'border-red-300' 
                                    : 'border-gray-300 group-hover:border-emerald-400'
                              }`}>
                                {formData.acceptTerms && <Check className="h-3 w-3 text-white" />}
                              </div>
                            </div>
                            <div className="text-sm text-gray-700 leading-relaxed">
                              I have read and agree to the{' '}
                              <Link to="/terms" target="_blank" className="text-emerald-600 hover:text-emerald-700 font-medium underline">
                                Terms of Service
                              </Link>
                            </div>
                          </label>
                          {errors.acceptTerms && (
                            <p className="text-xs text-red-600 flex items-center ml-8">
                              <X className="h-3 w-3 mr-1" />
                              {errors.acceptTerms}
                            </p>
                          )}

                          {/* Disclaimer */}
                          <label className="flex items-start space-x-3 cursor-pointer group">
                            <div className="relative">
                              <input
                                type="checkbox"
                                checked={formData.acceptDisclaimer}
                                onChange={(e) => updateField('acceptDisclaimer', e.target.checked)}
                                className="sr-only"
                              />
                              <div className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                                formData.acceptDisclaimer 
                                  ? 'bg-emerald-500 border-emerald-500' 
                                  : errors.acceptDisclaimer 
                                    ? 'border-red-300' 
                                    : 'border-gray-300 group-hover:border-emerald-400'
                              }`}>
                                {formData.acceptDisclaimer && <Check className="h-3 w-3 text-white" />}
                              </div>
                            </div>
                            <div className="text-sm text-gray-700 leading-relaxed">
                              I have read and agree to the{' '}
                              <Link to="/disclaimer" target="_blank" className="text-emerald-600 hover:text-emerald-700 font-medium underline">
                                Disclaimer
                              </Link>
                            </div>
                          </label>
                          {errors.acceptDisclaimer && (
                            <p className="text-xs text-red-600 flex items-center ml-8">
                              <X className="h-3 w-3 mr-1" />
                              {errors.acceptDisclaimer}
                            </p>
                          )}

                          {/* Data Processing Agreement */}
                          <label className="flex items-start space-x-3 cursor-pointer group">
                            <div className="relative">
                              <input
                                type="checkbox"
                                checked={formData.acceptDataProcessing}
                                onChange={(e) => updateField('acceptDataProcessing', e.target.checked)}
                                className="sr-only"
                              />
                              <div className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                                formData.acceptDataProcessing 
                                  ? 'bg-emerald-500 border-emerald-500' 
                                  : errors.acceptDataProcessing 
                                    ? 'border-red-300' 
                                    : 'border-gray-300 group-hover:border-emerald-400'
                              }`}>
                                {formData.acceptDataProcessing && <Check className="h-3 w-3 text-white" />}
                              </div>
                            </div>
                            <div className="text-sm text-gray-700 leading-relaxed">
                              I have read and agree to the{' '}
                              <Link to="/data-processing" target="_blank" className="text-emerald-600 hover:text-emerald-700 font-medium underline">
                                Data Processing Agreement
                              </Link>
                            </div>
                          </label>
                          {errors.acceptDataProcessing && (
                            <p className="text-xs text-red-600 flex items-center ml-8">
                              <X className="h-3 w-3 mr-1" />
                              {errors.acceptDataProcessing}
                            </p>
                          )}

                          {/* Cookie Policy */}
                          <label className="flex items-start space-x-3 cursor-pointer group">
                            <div className="relative">
                              <input
                                type="checkbox"
                                checked={formData.acceptCookiePolicy}
                                onChange={(e) => updateField('acceptCookiePolicy', e.target.checked)}
                                className="sr-only"
                              />
                              <div className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                                formData.acceptCookiePolicy 
                                  ? 'bg-emerald-500 border-emerald-500' 
                                  : errors.acceptCookiePolicy 
                                    ? 'border-red-300' 
                                    : 'border-gray-300 group-hover:border-emerald-400'
                              }`}>
                                {formData.acceptCookiePolicy && <Check className="h-3 w-3 text-white" />}
                              </div>
                            </div>
                            <div className="text-sm text-gray-700 leading-relaxed">
                              I have read and agree to the{' '}
                              <Link to="/cookies" target="_blank" className="text-emerald-600 hover:text-emerald-700 font-medium underline">
                                Cookie Policy
                              </Link>
                            </div>
                          </label>
                          {errors.acceptCookiePolicy && (
                            <p className="text-xs text-red-600 flex items-center ml-8">
                              <X className="h-3 w-3 mr-1" />
                              {errors.acceptCookiePolicy}
                            </p>
                          )}
                        </div>

                        <div className="mt-4 pt-3 border-t border-yellow-200">
                          <p className="text-xs text-yellow-600 flex items-start">
                            <Shield className="h-3 w-3 mr-1 mt-0.5 flex-shrink-0" />
                            You may also wish to review our{' '}
                            <Link to="/privacy" target="_blank" className="text-emerald-600 hover:text-emerald-700 font-medium underline mx-1">
                              Privacy Policy
                            </Link>
                            and{' '}
                            <Link to="/gdpr" target="_blank" className="text-emerald-600 hover:text-emerald-700 font-medium underline ml-1">
                              GDPR Compliance
                            </Link>
                            {' '}information.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-emerald-700 hover:via-teal-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/25"
                    >
                      {loading ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                          Creating Your Account...
                        </div>
                      ) : (
                        'Create Account'
                      )}
                    </button>
                  </form>
                )}

                {/* Sign In Link */}
                <div className="text-center pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link 
                      to="/login" 
                      className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors hover:underline"
                    >
                      Sign in here
                    </Link>
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    Join thousands of football fans who never miss their matches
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
