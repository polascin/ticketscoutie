import { useState } from 'react';
import { Mail, Send, RefreshCw, CheckCircle, AlertCircle, Clock, X } from 'lucide-react';

interface EmailVerificationPromptProps {
  email: string;
  onClose: () => void;
  onVerified?: () => void;
}

export default function EmailVerificationPrompt({ 
  email, 
  onClose, 
  onVerified: _onVerified 
}: EmailVerificationPromptProps) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | 'info' | null>(null);
  const [retryAfter, setRetryAfter] = useState<number | null>(null);

  const resendVerification = async () => {
    setLoading(true);
    setMessage('');
    setMessageType(null);

    try {
      const response = await fetch('/api/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Verification email sent successfully! Please check your inbox and spam folder.');
        setMessageType('success');
        setRetryAfter(null);
      } else {
        if (response.status === 429) {
          const retrySeconds = data.retry_after || 120;
          setRetryAfter(retrySeconds);
          setMessage(`Please wait ${Math.ceil(retrySeconds / 60)} minutes before requesting another verification email.`);
          setMessageType('info');
        } else {
          setMessage(data.error || 'Failed to send verification email. Please try again.');
          setMessageType('error');
        }
      }
    } catch (error) {
      setMessage('Network error. Please check your connection and try again.');
      setMessageType('error');
      console.error('Resend verification error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 px-6 py-4 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="text-center">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Mail className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-xl font-bold text-white">Email Verification Required</h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="text-center mb-6">
            <p className="text-gray-600 mb-2">
              Please verify your email address to continue:
            </p>
            <p className="font-semibold text-gray-900 bg-gray-50 rounded-lg px-3 py-2 text-sm">
              {email}
            </p>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
            <div className="flex items-start">
              <Clock className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-yellow-800 mb-2">
                  Check your email
                </h3>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Look for an email from TicketScoutie</li>
                  <li>• Check your spam or junk folder</li>
                  <li>• Click the verification link in the email</li>
                </ul>
              </div>
            </div>
          </div>

          {message && (
            <div className={`flex items-center p-4 rounded-xl mb-4 ${
              messageType === 'success' 
                ? 'bg-green-50 border border-green-200' 
                : messageType === 'info'
                ? 'bg-blue-50 border border-blue-200'
                : 'bg-red-50 border border-red-200'
            }`}>
              {messageType === 'success' ? (
                <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
              ) : messageType === 'info' ? (
                <Clock className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0" />
              )}
              <div className="flex-1">
                <p className={`text-sm font-medium ${
                  messageType === 'success' ? 'text-green-700' : 
                  messageType === 'info' ? 'text-blue-700' : 'text-red-700'
                }`}>
                  {message}
                </p>
                {retryAfter && (
                  <p className="text-xs text-blue-600 mt-1">
                    You can request another email in {Math.ceil(retryAfter / 60)} minutes.
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="space-y-4">
            <button
              onClick={resendVerification}
              disabled={loading || (retryAfter !== null && retryAfter > 0)}
              className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colours"
            >
              {loading ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Sending verification email...
                </>
              ) : (retryAfter !== null && retryAfter > 0) ? (
                <>
                  <Clock className="h-4 w-4 mr-2" />
                  Please wait {Math.ceil(retryAfter / 60)} minutes
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Resend verification email
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="w-full px-4 py-3 text-gray-600 font-medium border border-gray-300 rounded-xl hover:bg-gray-50 transition-colours"
            >
              I'll verify later
            </button>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Need help? Contact{' '}
              <a 
                href="mailto:support@ticketscoutie.com" 
                className="text-blue-600 hover:text-blue-700 underline"
              >
                support@ticketscoutie.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
