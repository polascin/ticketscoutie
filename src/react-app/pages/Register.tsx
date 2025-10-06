import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, Eye, EyeOff, CheckCircle, X, Loader2, User, UserCheck, Mail, Lock, AlertCircle, Shield, FileText, Cookie, Check } from 'lucide-react';
import { useAuth } from '@getmocha/users-service/react';
import EmailVerificationPrompt from '@/react-app/components/EmailVerificationPrompt';
import SEOHead from '@/react-app/components/SEOHead';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: 'customer' | 'agent';
  agentCode: string;
  acceptTerms: boolean;
  acceptDisclaimer: boolean;
  acceptDataProcessing: boolean;
  acceptCookiePolicy: boolean;
}

interface FormErrors {
  [key: string]: string;
}

interface PasswordStrength {
  score: number;
  feedback: string[];
  color: string;
}

export default function Register() {
  const navigate = useNavigate();
  const { user, isPending, redirectToLogin } = useAuth();
  
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'customer',
    agentCode: '',
    acceptTerms: false,
    acceptDisclaimer: false,
    acceptDataProcessing: false,
    acceptCookiePolicy: false
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState<string | null>(null);
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>({ score: 0, feedback: [], color: 'bg-gray-200' });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [authMethod, setAuthMethod] = useState<'google' | 'email'>('google');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user && !isPending) {
      navigate('/dashboard');
    }
  }, [user, isPending, navigate]);

  // Calculate password strength
  useEffect(() => {
    if (formData.password) {
      const password = formData.password;
      let score = 0;
      const feedback: string[] = [];

      if (password.length >= 8) score += 1;
      else feedback.push('At least 8 characters');

      if (/[a-z]/.test(password)) score += 1;
      else feedback.push('Lowercase letter');

      if (/[A-Z]/.test(password)) score += 1;
      else feedback.push('Uppercase letter');

      if (/\d/.test(password)) score += 1;
      else feedback.push('Number');

      if (/[^a-zA-Z0-9]/.test(password)) score += 1;
      else feedback.push('Special character');

      let color = 'bg-red-400';
      if (score >= 3) color = 'bg-yellow-400';
      if (score >= 4) color = 'bg-emerald-400';
      if (score === 5) color = 'bg-green-500';

      setPasswordStrength({ score, feedback, color });
    } else {
      setPasswordStrength({ score: 0, feedback: [], color: 'bg-gray-200' });
    }
  }, [formData.password]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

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

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }

    // Agent code validation
    if (formData.role === 'agent' && !formData.agentCode.trim()) {
      newErrors.agentCode = 'Agent code is required for agent accounts';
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

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password,
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          role: formData.role,
          agentCode: formData.agentCode.trim(),
          acceptTerms: formData.acceptTerms,
          acceptDisclaimer: formData.acceptDisclaimer,
          acceptDataProcessing: formData.acceptDataProcessing,
          acceptCookiePolicy: formData.acceptCookiePolicy
        })
      });

      const data = await response.json();

      if (response.ok) {
        setVerificationEmail(formData.email);
        setSuccess(true);
      } else {
        if (data.error?.includes('already exists')) {
          setErrors({ email: 'An account with this email already exists' });
        } else if (data.error?.includes('agent access code')) {
          setErrors({ agentCode: 'Invalid agent access code' });
        } else {
          setErrors({ general: data.error || 'Registration failed. Please try again.' });
        }
      }
    } catch (error) {
      setErrors({ general: 'Network error. Please check your connection and try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const getFormProgress = (): number => {
    const fields = ['firstName', 'lastName', 'email', 'password'];
    if (formData.role === 'agent') fields.push('agentCode');
    const filledFields = fields.filter(field => formData[field as keyof FormData]).length;
    const agreementFields = ['acceptTerms', 'acceptDisclaimer', 'acceptDataProcessing', 'acceptCookiePolicy'];
    const acceptedAgreements = agreementFields.filter(field => formData[field as keyof FormData]).length;
    
    return ((filledFields + acceptedAgreements) / (fields.length + agreementFields.length)) * 100;
  };

  const handleGoogleSignUp = async () => {
    try {
      setIsGoogleLoading(true);
      setErrors({});
      
      // Store the selected role in localStorage for post-registration assignment
      localStorage.setItem('pendingRole', formData.role);
      localStorage.setItem('pendingAgentCode', formData.agentCode);
      
      await redirectToLogin();
    } catch (error: any) {
      console.error('Google sign-up error:', error);
      setErrors({ general: 'Failed to initiate Google sign-up. Please try again.' });
      setIsGoogleLoading(false);
    }
  };

  const CustomCheckbox = ({ 
    id, 
    checked, 
    onChange, 
    label, 
    link, 
    icon: Icon, 
    error 
  }: { 
    id: string; 
    checked: boolean; 
    onChange: (checked: boolean) => void; 
    label: string; 
    link: string; 
    icon: any; 
    error?: string; 
  }) => (
    <div className="group">
      <div className={`flex items-start p-4 rounded-xl border-2 transition-all duration-200 ${
        checked 
          ? 'border-emerald-500 bg-emerald-50/50' 
          : 'border-gray-200 hover:border-gray-300 bg-white'
      } ${error ? 'border-red-300 bg-red-50/30' : ''}`}>
        <div className="flex items-center h-6 mt-0.5">
          <div className="relative">
            <input
              type="checkbox"
              id={id}
              checked={checked}
              onChange={(e) => onChange(e.target.checked)}
              className="absolute opacity-0 w-0 h-0 pointer-events-none"
            />
            <label 
              htmlFor={id}
              className={`flex items-center justify-center w-6 h-6 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                checked 
                  ? 'border-emerald-500 bg-emerald-500' 
                  : 'border-gray-300 bg-white hover:border-emerald-300'
              }`}
            >
              {checked && (
                <Check className="w-4 h-4 text-white animate-in fade-in duration-200" />
              )}
            </label>
          </div>
        </div>
        <div className="ml-4 flex-1">
          <div className="flex items-start">
            <Icon className={`w-5 h-5 mt-0.5 mr-3 transition-colors duration-200 ${
              checked ? 'text-emerald-600' : 'text-gray-400'
            }`} />
            <div className="flex-1">
              <label htmlFor={id} className="block text-sm font-medium text-gray-900 cursor-pointer">
                I accept the{' '}
                <Link
                  to={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-600 hover:text-emerald-700 underline underline-offset-2 font-semibold transition-colors duration-200"
                  onClick={(e) => e.stopPropagation()}
                >
                  {label}
                </Link>
              </label>
              {error && (
                <p className="text-red-600 text-xs mt-1 flex items-center animate-in slide-in-from-top-1 duration-200">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  {error}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (isPending) {
    return (
      <>
        <SEOHead 
          title="Loading Registration - TicketScoutie"
          description="Please wait while we prepare your registration page."
          noIndex={true}
        />
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-100 flex items-center justify-center">
          <div className="text-center">
            <div className="relative">
              <img 
                src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png" 
                alt="TicketScoutie" 
                className="w-20 h-20 object-contain mx-auto mb-6 animate-pulse"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full blur-xl opacity-20 animate-pulse"></div>
            </div>
            <Loader2 className="h-8 w-8 animate-spin text-emerald-600 mx-auto mb-4" />
            <p className="text-gray-600 font-medium">Preparing your registration...</p>
          </div>
        </div>
      </>
    );
  }

  if (success && verificationEmail) {
    return <EmailVerificationPrompt email={verificationEmail} onClose={() => navigate('/login')} />;
  }

  const progress = getFormProgress();

  return (
    <>
      <SEOHead 
        title="Create Account - TicketScoutie"
        description="Join TicketScoutie and never miss out on football tickets. Create your free account to start tracking tickets and get notified when they become available."
        noIndex={false}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-100 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg mx-auto">
          {/* Header with Progress */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-block mb-6 group">
              <img 
                src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-horizontal.png" 
                alt="TicketScoutie" 
                className="h-12 object-contain mx-auto transition-transform duration-200 group-hover:scale-105"
              />
            </Link>
            
            <div className="mb-6">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-3">
                Create Your Account
              </h1>
              <p className="text-gray-600 text-lg">Join thousands of football fans tracking their dream tickets</p>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-500">
              {Math.round(progress)}% complete
            </p>
          </div>

          {/* Registration Form */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/60 p-8">
            {/* General Error */}
            {errors.general && (
              <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4 animate-in slide-in-from-top-2 duration-300 mb-8">
                <div className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-red-800">Registration Error</p>
                    <p className="text-sm text-red-700 mt-1">{errors.general}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Account Type Selection */}
            <div className="space-y-4 mb-8">
              <label className="block text-sm font-bold text-gray-900 mb-4">
                Choose Your Account Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleInputChange('role', 'customer')}
                  className={`group p-6 rounded-2xl border-2 text-left transition-all duration-200 transform hover:scale-102 ${
                    formData.role === 'customer'
                      ? 'border-emerald-500 bg-gradient-to-br from-emerald-50 to-emerald-100 shadow-lg'
                      : 'border-gray-200 hover:border-gray-300 bg-white hover:shadow-md'
                  }`}
                >
                  <User className={`h-8 w-8 mb-4 transition-colors duration-200 ${
                    formData.role === 'customer' ? 'text-emerald-600' : 'text-gray-400 group-hover:text-gray-600'
                  }`} />
                  <div className="font-semibold text-base mb-1">Customer</div>
                  <div className="text-sm text-gray-600">Track tickets and receive alerts</div>
                </button>
                
                <button
                  type="button"
                  onClick={() => handleInputChange('role', 'agent')}
                  className={`group p-6 rounded-2xl border-2 text-left transition-all duration-200 transform hover:scale-102 ${
                    formData.role === 'agent'
                      ? 'border-emerald-500 bg-gradient-to-br from-emerald-50 to-emerald-100 shadow-lg'
                      : 'border-gray-200 hover:border-gray-300 bg-white hover:shadow-md'
                  }`}
                >
                  <UserCheck className={`h-8 w-8 mb-4 transition-colors duration-200 ${
                    formData.role === 'agent' ? 'text-emerald-600' : 'text-gray-400 group-hover:text-gray-600'
                  }`} />
                  <div className="font-semibold text-base mb-1">Agent</div>
                  <div className="text-sm text-gray-600">Extended access and features</div>
                </button>
              </div>
            </div>

            {/* Registration Method Selection */}
            <div className="space-y-4 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                Choose Registration Method
              </h3>
              <div className="flex bg-gray-100 rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => setAuthMethod('google')}
                  className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    authMethod === 'google'
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  Quick Google Sign-Up
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMethod('email')}
                  className={`flex-1 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    authMethod === 'email'
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  Email Registration
                </button>
              </div>
            </div>

            {authMethod === 'google' ? (
              /* Google Sign-Up */
              <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-200 rounded-3xl p-8 shadow-lg">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-indigo-100 px-4 py-2 rounded-full mb-4">
                    <svg className="h-5 w-5 text-blue-600 mr-2" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span className="text-sm font-semibold text-blue-700">Fast & Secure Registration</span>
                  </div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3">
                    Sign Up with Google
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed max-w-md mx-auto mb-6">
                    Create your TicketScoutie account instantly using your Google account. No passwords to remember, just secure access.
                  </p>
                </div>

                {/* Agent Code for Google */}
                {formData.role === 'agent' && (
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Agent Access Code *
                    </label>
                    <input
                      type="text"
                      value={formData.agentCode}
                      onChange={(e) => handleInputChange('agentCode', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your agent code"
                    />
                    {errors.agentCode && (
                      <p className="text-sm text-red-600 mt-1">{errors.agentCode}</p>
                    )}
                  </div>
                )}

                <button
                  onClick={handleGoogleSignUp}
                  disabled={isGoogleLoading || (formData.role === 'agent' && !formData.agentCode)}
                  className="w-full flex items-center justify-center px-6 py-4 bg-white border-2 border-blue-300 rounded-2xl shadow-lg text-gray-700 hover:bg-blue-50 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-xl group"
                >
                  {isGoogleLoading ? (
                    <>
                      <Loader2 className="h-6 w-6 animate-spin mr-3" />
                      Creating Account with Google...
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
                        Create Account with Google
                      </span>
                    </>
                  )}
                </button>

                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-500">
                    By continuing with Google, you agree to our{' '}
                    <Link to="/terms" className="text-blue-600 hover:underline">Terms of Service</Link>,{' '}
                    <Link to="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>, and{' '}
                    <Link to="/cookies" className="text-blue-600 hover:underline">Cookie Policy</Link>.
                  </p>
                </div>
              </div>
            ) : (
              /* Email Registration Form */
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                    Personal Information
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="block text-sm font-semibold text-gray-900">
                        First Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          onFocus={() => setFocusedField('firstName')}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full px-4 py-4 bg-white/80 border-2 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all duration-200 ${
                            errors.firstName ? 'border-red-400 bg-red-50/50' : 'border-gray-300 hover:border-gray-400'
                          } ${focusedField === 'firstName' ? 'transform scale-105 shadow-lg' : ''}`}
                          placeholder="Your first name"
                        />
                      </div>
                      {errors.firstName && (
                        <p className="text-sm text-red-600 flex items-center animate-in slide-in-from-top-1 duration-200">
                          <X className="h-4 w-4 mr-1" />
                          {errors.firstName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="lastName" className="block text-sm font-semibold text-gray-900">
                        Last Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                          onFocus={() => setFocusedField('lastName')}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full px-4 py-4 bg-white/80 border-2 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all duration-200 ${
                            errors.lastName ? 'border-red-400 bg-red-50/50' : 'border-gray-300 hover:border-gray-400'
                          } ${focusedField === 'lastName' ? 'transform scale-105 shadow-lg' : ''}`}
                          placeholder="Your last name"
                        />
                      </div>
                      {errors.lastName && (
                        <p className="text-sm text-red-600 flex items-center animate-in slide-in-from-top-1 duration-200">
                          <X className="h-4 w-4 mr-1" />
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-900">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full pl-12 pr-4 py-4 bg-white/80 border-2 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all duration-200 ${
                          errors.email ? 'border-red-400 bg-red-50/50' : 'border-gray-300 hover:border-gray-400'
                        } ${focusedField === 'email' ? 'transform scale-105 shadow-lg' : ''}`}
                        placeholder="your.email@example.com"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-sm text-red-600 flex items-center animate-in slide-in-from-top-1 duration-200">
                        <X className="h-4 w-4 mr-1" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div className="space-y-2">
                    <label htmlFor="password" className="block text-sm font-semibold text-gray-900">
                      Password *
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        onFocus={() => setFocusedField('password')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full pl-12 pr-12 py-4 bg-white/80 border-2 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all duration-200 ${
                          errors.password ? 'border-red-400 bg-red-50/50' : 'border-gray-300 hover:border-gray-400'
                        } ${focusedField === 'password' ? 'transform scale-105 shadow-lg' : ''}`}
                        placeholder="Create a strong password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    
                    {/* Password Strength Indicator */}
                    {formData.password && (
                      <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full transition-all duration-300 ${passwordStrength.color}`}
                              style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-medium text-gray-600">
                            {passwordStrength.score < 3 ? 'Weak' : passwordStrength.score < 4 ? 'Good' : 'Strong'}
                          </span>
                        </div>
                        {passwordStrength.feedback.length > 0 && (
                          <div className="text-xs text-gray-600">
                            <span>Missing: </span>
                            {passwordStrength.feedback.join(', ')}
                          </div>
                        )}
                      </div>
                    )}
                    
                    {errors.password && (
                      <p className="text-sm text-red-600 flex items-center animate-in slide-in-from-top-1 duration-200">
                        <X className="h-4 w-4 mr-1" />
                        {errors.password}
                      </p>
                    )}
                  </div>

                  {/* Agent Code (conditional) */}
                  {formData.role === 'agent' && (
                    <div className="space-y-2 animate-in slide-in-from-right-2 duration-300">
                      <label htmlFor="agentCode" className="block text-sm font-semibold text-gray-900">
                        Agent Access Code *
                      </label>
                      <input
                        type="text"
                        id="agentCode"
                        value={formData.agentCode}
                        onChange={(e) => handleInputChange('agentCode', e.target.value)}
                        onFocus={() => setFocusedField('agentCode')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full px-4 py-4 bg-white/80 border-2 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all duration-200 ${
                          errors.agentCode ? 'border-red-400 bg-red-50/50' : 'border-gray-300 hover:border-gray-400'
                        } ${focusedField === 'agentCode' ? 'transform scale-105 shadow-lg' : ''}`}
                        placeholder="Enter your agent code"
                      />
                      {errors.agentCode && (
                        <p className="text-sm text-red-600 flex items-center animate-in slide-in-from-top-1 duration-200">
                          <X className="h-4 w-4 mr-1" />
                          {errors.agentCode}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Legal Agreements */}
                <div className="space-y-6">
                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <Shield className="w-5 h-5 mr-2 text-emerald-600" />
                      Legal Agreements
                    </h3>
                    <p className="text-sm text-gray-600 mb-6">
                      Please review and accept our legal agreements to create your account.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <CustomCheckbox
                      id="acceptTerms"
                      checked={formData.acceptTerms}
                      onChange={(checked) => handleInputChange('acceptTerms', checked)}
                      label="Terms of Service"
                      link="/terms"
                      icon={FileText}
                      error={errors.acceptTerms}
                    />
                    
                    <CustomCheckbox
                      id="acceptDisclaimer"
                      checked={formData.acceptDisclaimer}
                      onChange={(checked) => handleInputChange('acceptDisclaimer', checked)}
                      label="Disclaimer"
                      link="/disclaimer"
                      icon={AlertCircle}
                      error={errors.acceptDisclaimer}
                    />
                    
                    <CustomCheckbox
                      id="acceptDataProcessing"
                      checked={formData.acceptDataProcessing}
                      onChange={(checked) => handleInputChange('acceptDataProcessing', checked)}
                      label="Data Processing Agreement"
                      link="/data-processing"
                      icon={Shield}
                      error={errors.acceptDataProcessing}
                    />
                    
                    <CustomCheckbox
                      id="acceptCookiePolicy"
                      checked={formData.acceptCookiePolicy}
                      onChange={(checked) => handleInputChange('acceptCookiePolicy', checked)}
                      label="Cookie Policy"
                      link="/cookies"
                      icon={Cookie}
                      error={errors.acceptCookiePolicy}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={isLoading || progress < 100}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold py-5 px-6 rounded-2xl hover:from-emerald-700 hover:to-teal-700 focus:ring-4 focus:ring-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-xl hover:shadow-2xl flex items-center justify-center text-lg"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-6 w-6 animate-spin mr-3" />
                        Creating Your Account...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-6 w-6 mr-3" />
                        Create Account
                      </>
                    )}
                  </button>
                  
                  {progress < 100 && (
                    <p className="text-center text-sm text-gray-500 mt-3">
                      Complete all fields to enable registration
                    </p>
                  )}
                </div>
              </form>
            )}

            {/* Sign In Link */}
            <div className="mt-8 text-center pt-6 border-t border-gray-200">
              <p className="text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors duration-200">
                  Sign in here
                </Link>
              </p>
            </div>
          </div>

          {/* Back to Home */}
          <div className="mt-8 text-center">
            <Link 
              to="/" 
              className="inline-flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-200 group"
            >
              <ArrowLeft className="h-4 w-4 mr-2 transition-transform duration-200 group-hover:-translate-x-1" />
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
