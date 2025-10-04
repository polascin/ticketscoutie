import { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router';
import { Mail, CheckCircle, AlertCircle, Clock, RefreshCw, ArrowLeft, Send } from 'lucide-react';

export default function EmailVerification() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');
  const email = searchParams.get('email');
  
  const [status, setStatus] = useState<'verifying' | 'success' | 'error' | 'pending'>('pending');
  const [message, setMessage] = useState('');
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState('');
  const [userDetails, setUserDetails] = useState<{ email?: string; firstName?: string; lastName?: string }>({});

  // If token is present, verify immediately
  useEffect(() => {
    if (token) {
      verifyEmail(token);
    } else if (email) {
      checkVerificationStatus(email);
    }
  }, [token, email]);

  const verifyEmail = async (verificationToken: string) => {
    setStatus('verifying');

    try {
      const response = await fetch(`/api/verify-email?token=${verificationToken}`);
      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage(data.message);
        setUserDetails(data.user || {});
        
        // Redirect to login after 3 seconds
        setTimeout(() => {
          navigate('/login?verified=true');
        }, 3000);
      } else {
        setStatus('error');
        setMessage(data.error || 'Email verification failed');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Network error. Please try again.');
      console.error('Email verification error:', error);
    }
  };

  const checkVerificationStatus = async (userEmail: string) => {
    try {
      const response = await fetch(`/api/verification-status/${encodeURIComponent(userEmail)}`);
      const data = await response.json();

      if (response.ok) {
        if (data.email_verified) {
          setStatus('success');
          setMessage('Your email address is already verified!');
          setUserDetails({ email: userEmail });
        } else {
          setStatus('pending');
        }
      }
    } catch (error) {
      console.error('Status check error:', error);
    }
  };

  const resendVerification = async () => {
    const targetEmail = email || userDetails.email;
    if (!targetEmail) {
      setResendMessage('Email address is required');
      return;
    }

    setResendLoading(true);
    setResendMessage('');

    try {
      const response = await fetch('/api/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: targetEmail }),
      });

      const data = await response.json();

      if (response.ok) {
        setResendMessage('Verification email sent! Please check your inbox and spam folder.');
      } else {
        setResendMessage(data.error || 'Failed to send verification email');
      }
    } catch (error) {
      setResendMessage('Network error. Please try again.');
      console.error('Resend verification error:', error);
    } finally {
      setResendLoading(false);
    }
  };

  const renderContent = () => {
    switch (status) {
      case 'verifying':
        return (
          <div className="text-center">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full opacity-20 animate-pulse"></div>
              <div className="relative w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full flex items-center justify-center">
                <RefreshCw className="h-10 w-10 text-emerald-600 animate-spin" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Verifying Your Email</h2>
            <p className="text-gray-600 text-lg mb-6">
              Please wait while we verify your email address...
            </p>
            <div className="flex items-center justify-center space-x-2 text-emerald-600">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-emerald-600 border-t-transparent"></div>
              <span className="text-sm font-medium">Processing verification...</span>
            </div>
          </div>
        );

      case 'success':
        return (
          <div className="text-center">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full opacity-20 animate-pulse"></div>
              <CheckCircle className="relative h-20 w-20 text-emerald-600 mx-auto animate-bounce" />
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">
              Email Verified Successfully!
            </h2>
            {userDetails.firstName && (
              <p className="text-xl text-gray-700 mb-4">
                Welcome to TicketScoutie, {userDetails.firstName}!
              </p>
            )}
            <p className="text-gray-600 mb-8 leading-relaxed">
              {message || 'Your email address has been verified. You can now sign in to your account and start tracking your favourite football matches.'}
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-2 text-emerald-600 mb-6">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-emerald-600 border-t-transparent"></div>
                <p className="text-sm font-medium">Redirecting to sign in page...</p>
              </div>
              
              <Link
                to="/login"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:shadow-emerald-500/25"
              >
                Sign In Now
              </Link>
              
              <p className="text-xs text-gray-500 mt-4">
                You can now access all TicketScoutie features including ticket alerts, price tracking, and more!
              </p>
            </div>
          </div>
        );

      case 'error':
        return (
          <div className="text-center">
            <div className="relative mb-6">
              <AlertCircle className="h-20 w-20 text-red-500 mx-auto" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Verification Failed</h2>
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
              <p className="text-red-700 font-medium">
                {message || 'Unable to verify your email address'}
              </p>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-600 mb-6">
                This could happen if the verification link has expired or has already been used.
              </p>
              
              {email && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-blue-900 mb-3">Need a new verification email?</h3>
                  <p className="text-blue-700 text-sm mb-4">
                    We can send another verification email to <strong>{email}</strong>
                  </p>
                  
                  <button
                    onClick={resendVerification}
                    disabled={resendLoading}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colours"
                  >
                    {resendLoading ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send New Verification Email
                      </>
                    )}
                  </button>
                  
                  {resendMessage && (
                    <div className={`mt-4 p-3 rounded-lg ${
                      resendMessage.includes('sent') || resendMessage.includes('check')
                        ? 'bg-green-50 border border-green-200 text-green-700'
                        : 'bg-red-50 border border-red-200 text-red-700'
                    }`}>
                      <p className="text-sm font-medium">{resendMessage}</p>
                    </div>
                  )}
                </div>
              )}
              
              <div className="pt-4 border-t border-gray-200">
                <Link
                  to="/register"
                  className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium transition-colours hover:underline"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Registration
                </Link>
              </div>
            </div>
          </div>
        );

      case 'pending':
      default:
        return (
          <div className="text-center">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-teal-400 rounded-full opacity-20"></div>
              <div className="relative w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-blue-100 to-teal-100 rounded-full flex items-center justify-center">
                <Mail className="h-10 w-10 text-blue-600" />
              </div>
            </div>
            
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Check Your Email</h2>
            {email && (
              <p className="text-xl text-gray-700 mb-4">
                We've sent a verification email to <strong>{email}</strong>
              </p>
            )}
            <p className="text-gray-600 mb-8 leading-relaxed">
              Please click the verification link in your email to activate your TicketScoutie account.
              The link will expire in 24 hours.
            </p>
            
            <div className="space-y-6">
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
                  <div className="text-left">
                    <h3 className="text-sm font-semibold text-yellow-800 mb-2">Haven't received the email?</h3>
                    <ul className="text-sm text-yellow-700 space-y-1">
                      <li>• Check your spam or junk folder</li>
                      <li>• Make sure you entered the correct email address</li>
                      <li>• Wait a few minutes - emails can sometimes be delayed</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              {email && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-blue-900 mb-3">Still no email?</h3>
                  <p className="text-blue-700 text-sm mb-4">
                    We can resend the verification email to your address
                  </p>
                  
                  <button
                    onClick={resendVerification}
                    disabled={resendLoading}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colours"
                  >
                    {resendLoading ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Resend Verification Email
                      </>
                    )}
                  </button>
                  
                  {resendMessage && (
                    <div className={`mt-4 p-3 rounded-lg ${
                      resendMessage.includes('sent') || resendMessage.includes('check')
                        ? 'bg-green-50 border border-green-200 text-green-700'
                        : 'bg-red-50 border border-red-200 text-red-700'
                    }`}>
                      <p className="text-sm font-medium">{resendMessage}</p>
                    </div>
                  )}
                </div>
              )}
              
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <Link
                  to="/login"
                  className="inline-flex items-center text-gray-600 hover:text-gray-800 font-medium transition-colours hover:underline"
                >
                  Already verified? Sign in here
                </Link>
                <br />
                <Link
                  to="/"
                  className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium transition-colours hover:underline"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 flex items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full">
        <div className="glass-card rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 px-8 py-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/10 to-transparent"></div>
            <div className="relative text-center">
              <img 
                src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png" 
                alt="TicketScoutie" 
                className="w-12 h-12 object-contain mx-auto mb-4 brightness-0 invert opacity-90"
              />
              <h1 className="text-2xl font-bold text-white mb-2">Email Verification</h1>
              <p className="text-emerald-100 text-sm">
                Complete your TicketScoutie account setup
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {renderContent()}
          </div>
        </div>
        
        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            Need help? Contact us at{' '}
            <a 
              href="mailto:support@ticketscoutie.com" 
              className="text-emerald-600 hover:text-emerald-700 font-medium hover:underline"
            >
              support@ticketscoutie.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
