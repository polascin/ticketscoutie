import { useState, useEffect, useRef } from 'react';
import { 
  Phone, 
  CheckCircle, 
  AlertCircle, 
  Send, 
  Shield,
  Clock,
  RefreshCw,
  X
} from 'lucide-react';

interface PhoneVerificationProps {
  phoneNumber?: string;
  isVerified?: boolean;
  onPhoneUpdate?: (phone: string) => void;
  onVerificationComplete?: () => void;
  className?: string;
  compact?: boolean;
}

export default function PhoneVerification({
  phoneNumber = '',
  isVerified = false,
  onPhoneUpdate,
  onVerificationComplete,
  className = '',
  compact = false
}: PhoneVerificationProps) {
  
  
  // State management
  const [phone, setPhone] = useState(phoneNumber);
  const [verificationCode, setVerificationCode] = useState('');
  const [step, setStep] = useState<'phone' | 'verify'>('phone');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [canResend, setCanResend] = useState(true);
  
  // Refs for auto-focus
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const codeInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Timer for resend cooldown
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [timeLeft]);

  // Format international phone number as user types
  const formatPhoneNumber = (value: string) => {
    // Remove all non-digits and non-plus signs
    let cleaned = value.replace(/[^\d+]/g, '');
    
    // Ensure it starts with + if it contains digits
    if (cleaned && !cleaned.startsWith('+')) {
      cleaned = '+' + cleaned;
    }
    
    // Basic formatting for readability
    if (cleaned.length > 1) {
      // Add spaces for better readability: +CC NNN NNN NNNN
      const digits = cleaned.slice(1); // Remove +
      if (digits.length > 3) {
        return `+${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9)}`.trim();
      } else {
        return cleaned;
      }
    }
    
    return cleaned;
  };

  const validatePhoneNumber = (phoneNum: string) => {
    // Remove all non-digits
    const cleaned = phoneNum.replace(/[^\d+]/g, '');
    
    // Must start with + and have country code
    if (!cleaned.startsWith('+')) {
      return false;
    }
    
    const digits = cleaned.slice(1); // Remove +
    
    // International phone numbers typically have 6-15 digits after country code
    // This covers most international formats
    if (digits.length >= 6 && digits.length <= 15) {
      // Additional validation: must be all digits
      return /^\d+$/.test(digits);
    }
    
    return false;
  };

  const handlePhoneChange = (value: string) => {
    const formatted = formatPhoneNumber(value);
    setPhone(formatted);
    onPhoneUpdate?.(formatted);
    
    // Clear errors when user starts typing
    if (error) setError(null);
  };

  const sendVerificationCode = async () => {
    if (!validatePhoneNumber(phone)) {
      setError('Please enter a valid international phone number (e.g., +44 7123 456 789)');
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/phone/send-verification', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ phone: phone.replace(/[^\d+]/g, '') })
      });

      const data = await response.json();
      
      if (response.ok) {
        setStep('verify');
        let successMessage = 'Verification code sent to your phone';
        
        // Show additional info for development mode
        if (data.development_mode) {
          successMessage += ' (also sent via email for testing)';
        }
        
        setSuccess(successMessage);
        setTimeLeft(60); // 60 second cooldown
        setCanResend(false);
        
        // Focus first code input
        setTimeout(() => {
          codeInputRefs.current[0]?.focus();
        }, 100);
      } else {
        // Handle specific error codes
        if (data.code === 'RATE_LIMITED') {
          setError(`Too many attempts. Please wait ${Math.ceil((data.retry_after || 300) / 60)} minutes before trying again.`);
        } else {
          setError(data.error || 'Failed to send verification code');
        }
      }
    } catch (error) {
      console.error('Phone verification error:', error);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const verifyCode = async () => {
    if (verificationCode.length !== 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/phone/verify', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ 
          phone: phone.replace(/[^\d+]/g, ''), 
          code: verificationCode 
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setSuccess('Phone number verified successfully!');
        onVerificationComplete?.();
        
        // Reset form after success
        setTimeout(() => {
          setStep('phone');
          setVerificationCode('');
          setSuccess(null);
        }, 2000);
      } else {
        // Handle specific error codes
        if (data.code === 'CODE_EXPIRED') {
          setError('Verification code has expired. Please request a new code.');
          // Auto-reset to phone input step
          setTimeout(() => {
            setStep('phone');
            setVerificationCode('');
          }, 2000);
        } else if (data.code === 'INVALID_CODE') {
          setError('Invalid verification code. Please check and try again.');
          // Clear the code input for retry
          setVerificationCode('');
          setTimeout(() => {
            codeInputRefs.current[0]?.focus();
          }, 100);
        } else {
          setError(data.error || 'Failed to verify code. Please try again.');
        }
      }
    } catch (error) {
      console.error('Phone verification error:', error);
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCodeInput = (index: number, value: string) => {
    // Only allow digits
    const digit = value.replace(/\D/g, '').slice(-1);
    
    const newCode = verificationCode.split('');
    newCode[index] = digit;
    const updatedCode = newCode.join('');
    
    setVerificationCode(updatedCode);
    
    // Auto-focus next input
    if (digit && index < 5) {
      codeInputRefs.current[index + 1]?.focus();
    }
    
    // Auto-verify when code is complete
    if (updatedCode.length === 6) {
      setTimeout(() => verifyCode(), 100);
    }
    
    // Clear errors when user starts typing
    if (error) setError(null);
  };

  const handleCodeKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
      codeInputRefs.current[index - 1]?.focus();
    }
  };

  const resetVerification = () => {
    setStep('phone');
    setVerificationCode('');
    setError(null);
    setSuccess(null);
    setTimeLeft(0);
    setCanResend(true);
  };

  const formatTimeLeft = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (compact && isVerified) {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <CheckCircle className="h-4 w-4 text-green-600" />
        <span className="text-sm text-green-700">Phone verified</span>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Header */}
      {!compact && (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Phone className="h-5 w-5 text-grey-600" />
            <h3 className="text-lg font-medium text-grey-900">Phone Verification</h3>
            {isVerified && (
              <CheckCircle className="h-5 w-5 text-green-600" />
            )}
          </div>
          
          {step === 'verify' && (
            <button
              onClick={resetVerification}
              className="text-sm text-grey-500 hover:text-grey-700 flex items-center"
            >
              <X className="h-4 w-4 mr-1" />
              Change number
            </button>
          )}
        </div>
      )}

      {/* Status Messages */}
      {error && (
        <div className="flex items-center p-3 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0" />
          <span className="text-sm text-red-700">{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-center p-3 bg-green-50 border border-green-200 rounded-lg">
          <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
          <span className="text-sm text-green-700">{success}</span>
        </div>
      )}

      {/* Phone Input Step */}
      {step === 'phone' && (
        <div className="space-y-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-grey-700 mb-2">
              International Phone Number
            </label>
            <div className="relative">
              <input
                ref={phoneInputRef}
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                placeholder="+44 7123 456 789"
                className="w-full px-4 py-3 pl-12 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                disabled={loading || isVerified}
              />
              <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-grey-400" />
            </div>
            <p className="text-xs text-grey-500 mt-1">
              Include your country code (e.g., +44 for UK, +1 for US/Canada)
            </p>
          </div>

          <button
            onClick={sendVerificationCode}
            disabled={loading || !validatePhoneNumber(phone) || isVerified}
            className="w-full flex items-center justify-center px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Sending...
              </>
            ) : isVerified ? (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Verified
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Send Verification Code
              </>
            )}
          </button>
        </div>
      )}

      {/* Verification Code Step */}
      {step === 'verify' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-grey-700 mb-2">
              Enter Verification Code
            </label>
            <p className="text-sm text-grey-600 mb-4">
              We've sent a 6-digit code to {phone}
            </p>
            
            {/* Code Input Fields */}
            <div className="flex justify-center space-x-2">
              {Array.from({ length: 6 }).map((_, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    codeInputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={verificationCode[index] || ''}
                  onChange={(e) => handleCodeInput(index, e.target.value)}
                  onKeyDown={(e) => handleCodeKeyDown(index, e)}
                  className="w-12 h-12 text-center text-lg font-semibold border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  disabled={loading}
                />
              ))}
            </div>
          </div>

          {/* Resend Code */}
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-grey-500">
              <Clock className="h-4 w-4 mr-1" />
              {timeLeft > 0 ? (
                <span>Resend in {formatTimeLeft(timeLeft)}</span>
              ) : (
                <span>Didn't receive a code?</span>
              )}
            </div>
            
            <button
              onClick={sendVerificationCode}
              disabled={!canResend || loading}
              className="text-sm text-emerald-600 hover:text-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 rounded"
            >
              <RefreshCw className="h-4 w-4 mr-1" />
              Resend Code
            </button>
          </div>

          <button
            onClick={verifyCode}
            disabled={verificationCode.length !== 6 || loading}
            className="w-full flex items-center justify-center px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Verifying...
              </>
            ) : (
              <>
                <Shield className="h-4 w-4 mr-2" />
                Verify Phone Number
              </>
            )}
          </button>
        </div>
      )}

      {/* Security Notice */}
      {!compact && (
        <div className="flex items-start p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <Shield className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-blue-700">
            <p className="font-medium">Why verify your phone?</p>
            <p className="mt-1">
              Phone verification enables SMS alerts for urgent ticket notifications and 
              adds an extra layer of security to your account. Works with any international number.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// Compact verification status component
export function PhoneVerificationStatus({ 
  isVerified, 
  phoneNumber,
  onVerify,
  className = '' 
}: {
  isVerified: boolean;
  phoneNumber?: string;
  onVerify?: () => void;
  className?: string;
}) {
  if (isVerified) {
    return (
      <div className={`flex items-center space-x-2 text-green-700 ${className}`}>
        <CheckCircle className="h-4 w-4" />
        <span className="text-sm">Verified</span>
        {phoneNumber && (
          <span className="text-xs text-grey-500">({phoneNumber})</span>
        )}
      </div>
    );
  }

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <AlertCircle className="h-4 w-4 text-orange-600" />
      <span className="text-sm text-orange-700">Not verified</span>
      {onVerify && (
        <button
          onClick={onVerify}
          className="text-xs text-blue-600 hover:text-blue-700 underline"
        >
          Verify now
        </button>
      )}
    </div>
  );
}

// Phone verification reminder component
export function PhoneVerificationReminder({ 
  onDismiss, 
  onVerify 
}: { 
  onDismiss: () => void; 
  onVerify: () => void; 
}) {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <Phone className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-blue-900">
              Verify your phone number
            </h4>
            <p className="text-sm text-blue-700 mt-1">
              Get instant SMS notifications for ticket availability and price drops. 
              Verification takes less than a minute.
            </p>
          </div>
        </div>
        <button
          onClick={onDismiss}
          className="text-blue-400 hover:text-blue-600 ml-4"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      
      <div className="mt-4 flex space-x-3">
        <button
          onClick={onVerify}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Verify Now
        </button>
        <button
          onClick={onDismiss}
          className="px-4 py-2 text-blue-600 text-sm hover:text-blue-700 transition-colors"
        >
          Maybe later
        </button>
      </div>
    </div>
  );
}
