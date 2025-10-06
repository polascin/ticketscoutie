import { useState, useEffect } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import { CreditCard, AlertCircle, X, CheckCircle, Shield, DollarSign } from 'lucide-react';
import type { MochaUser } from '@/shared/types';

// Load Stripe with publishable key
const getStripePublishableKey = async () => {
  try {
    const response = await fetch('/api/config/stripe-key');
    const data = await response.json();
    return data.publishable_key;
  } catch (error) {
    console.error('Failed to load Stripe key:', error);
    return null;
  }
};

const stripePromise = getStripePublishableKey().then(key => 
  key ? loadStripe(key) : null
);

interface PaymentFormProps {
  planType: 'basic' | 'pro' | 'premium';
  billingCycle: 'monthly' | 'yearly';
  amount: number;
  onSuccess: (paymentIntentId: string) => void;
  onCancel: () => void;
  className?: string;
  paymentMethod?: 'stripe' | 'paypal';
}

interface CustomerInfo {
  email: string;
  name: string;
  billingAddress: {
    line1: string;
    line2: string;
    city: string;
    postal_code: string;
    country: string;
  };
}

function CheckoutForm({ planType, billingCycle, amount, onSuccess, onCancel, className = '' }: PaymentFormProps) {
  const { user } = useAuth();
  const typedUser = user as MochaUser | null;
  const stripe = useStripe();
  const elements = useElements();
  
  // State management
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  
  // Form validation
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [cardComplete, setCardComplete] = useState(false);
  
  // Cookie Policy acceptance
  const [cookiePolicyAccepted, setCookiePolicyAccepted] = useState(false);
  
  // Customer information
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    email: typedUser?.email || '',
    name: typedUser?.google_user_data?.name || '',
    billingAddress: {
      line1: '',
      line2: '',
      city: '',
      postal_code: '',
      country: 'GB'
    }
  });

  // Create PaymentIntent on component mount
  useEffect(() => {
    createPaymentIntent();
  }, []);

  // Form validation
  useEffect(() => {
    validateForm();
  }, [customerInfo, cardComplete, cookiePolicyAccepted]);

  const createPaymentIntent = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/payments/create-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan_type: planType,
          billing_cycle: billingCycle,
          amount: amount * 100, // Convert to pence
          currency: 'gbp'
        })
      });

      if (response.ok) {
        const data = await response.json();
        setClientSecret(data.client_secret);
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'Failed to initialize payment');
      }
    } catch (err) {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    
    if (!customerInfo.name.trim()) {
      errors.name = 'Full name is required';
    }
    
    if (!customerInfo.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(customerInfo.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!customerInfo.billingAddress.line1.trim()) {
      errors.address_line1 = 'Address is required';
    }
    
    if (!customerInfo.billingAddress.city.trim()) {
      errors.city = 'City is required';
    }
    
    if (!customerInfo.billingAddress.postal_code.trim()) {
      errors.postal_code = 'Postal code is required';
    } else if (!/^[A-Z]{1,2}[0-9R][0-9A-Z]? [0-9][A-Z]{2}$/i.test(customerInfo.billingAddress.postal_code)) {
      errors.postal_code = 'Please enter a valid UK postal code';
    }
    
    if (!cardComplete) {
      errors.card = 'Please enter valid card details';
    }
    
    if (!cookiePolicyAccepted) {
      errors.cookiePolicy = 'You must accept the Cookie Policy to continue';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements || !clientSecret) {
      setError('Payment system not ready. Please try again.');
      return;
    }

    if (!validateForm()) {
      setError('Please correct the errors below');
      return;
    }

    setProcessing(true);
    setError(null);

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      setError('Card element not found');
      setProcessing(false);
      return;
    }

    try {
      const { error: paymentError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: customerInfo.name,
            email: customerInfo.email,
            address: customerInfo.billingAddress
          }
        }
      });

      if (paymentError) {
        setError(paymentError.message || 'Payment failed');
      } else if (paymentIntent?.status === 'succeeded') {
        setSucceeded(true);
        
        // Create subscription record
        await createSubscription(paymentIntent.id);
        
        // Call success callback after a brief delay to show success state
        setTimeout(() => {
          onSuccess(paymentIntent.id);
        }, 2000);
      }
    } catch (err) {
      setError('Payment processing failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const createSubscription = async (paymentIntentId: string) => {
    try {
      await fetch('/api/payments/create-subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          payment_intent_id: paymentIntentId,
          plan_type: planType,
          billing_cycle: billingCycle,
          amount: amount
        })
      });
    } catch (err) {
      console.error('Failed to create subscription record:', err);
    }
  };

  const updateCustomerInfo = (field: string, value: string) => {
    if (field.startsWith('billingAddress.')) {
      const addressField = field.split('.')[1];
      setCustomerInfo(prev => ({
        ...prev,
        billingAddress: {
          ...prev.billingAddress,
          [addressField]: value
        }
      }));
    } else {
      setCustomerInfo(prev => ({ ...prev, [field]: value }));
    }
    
    // Clear field error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#374151',
        fontFamily: 'Inter, sans-serif',
        '::placeholder': {
          color: '#9CA3AF',
        },
      },
      invalid: {
        color: '#EF4444',
        iconColor: '#EF4444',
      },
    },
    hidePostalCode: true // We collect this separately
  };

  // Success state
  if (succeeded) {
    return (
      <div className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 ${className}`}>
        <div className="bg-white rounded-xl max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-grey-900 mb-2">Payment Successful!</h3>
          <p className="text-grey-600 mb-4">
            Your {planType} plan is now active. You'll receive a confirmation email shortly.
          </p>
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-emerald-600 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 ${className}`}>
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-grey-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-grey-900">Complete Your Purchase</h3>
                <p className="text-sm text-grey-600">
                  {planType.charAt(0).toUpperCase() + planType.slice(1)} Plan - {billingCycle}
                </p>
              </div>
            </div>
            <button
              onClick={onCancel}
              disabled={processing}
              className="p-2 hover:bg-grey-100 rounded-lg transition-colors disabled:opacity-50"
            >
              <X className="h-5 w-5 text-grey-500" />
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="p-6 border-b border-grey-100 bg-grey-50">
          <h4 className="font-medium text-grey-900 mb-4">Order Summary</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-grey-700">
                TicketScoutie {planType.charAt(0).toUpperCase() + planType.slice(1)}
              </span>
              <span className="font-medium text-grey-900">£{amount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-sm text-grey-600">
              <span>Billing: {billingCycle}</span>
              <span>VAT included</span>
            </div>
            {billingCycle === 'yearly' && (
              <div className="flex justify-between items-center text-sm text-green-600">
                <span>Annual discount applied</span>
                <span>Save 20%</span>
              </div>
            )}
            <div className="flex justify-between items-center pt-3 border-t border-grey-200">
              <span className="font-semibold text-grey-900">Total</span>
              <span className="font-semibold text-grey-900">£{amount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Customer Information */}
          <div>
            <h4 className="font-medium text-grey-900 mb-4">Billing Information</h4>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-grey-700 mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={customerInfo.name}
                  onChange={(e) => updateCustomerInfo('name', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    formErrors.name ? 'border-red-300' : 'border-grey-300'
                  }`}
                  required
                />
                {formErrors.name && (
                  <p className="text-sm text-red-600 mt-1">{formErrors.name}</p>
                )}
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-grey-700 mb-1">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => updateCustomerInfo('email', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    formErrors.email ? 'border-red-300' : 'border-grey-300'
                  }`}
                  required
                />
                {formErrors.email && (
                  <p className="text-sm text-red-600 mt-1">{formErrors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="address1" className="block text-sm font-medium text-grey-700 mb-1">
                  Address Line 1
                </label>
                <input
                  id="address1"
                  type="text"
                  value={customerInfo.billingAddress.line1}
                  onChange={(e) => updateCustomerInfo('billingAddress.line1', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    formErrors.address_line1 ? 'border-red-300' : 'border-grey-300'
                  }`}
                  required
                />
                {formErrors.address_line1 && (
                  <p className="text-sm text-red-600 mt-1">{formErrors.address_line1}</p>
                )}
              </div>

              <div>
                <label htmlFor="address2" className="block text-sm font-medium text-grey-700 mb-1">
                  Address Line 2 (Optional)
                </label>
                <input
                  id="address2"
                  type="text"
                  value={customerInfo.billingAddress.line2}
                  onChange={(e) => updateCustomerInfo('billingAddress.line2', e.target.value)}
                  className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-grey-700 mb-1">
                    City
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={customerInfo.billingAddress.city}
                    onChange={(e) => updateCustomerInfo('billingAddress.city', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                      formErrors.city ? 'border-red-300' : 'border-grey-300'
                    }`}
                    required
                  />
                  {formErrors.city && (
                    <p className="text-sm text-red-600 mt-1">{formErrors.city}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="postal_code" className="block text-sm font-medium text-grey-700 mb-1">
                    Postal Code
                  </label>
                  <input
                    id="postal_code"
                    type="text"
                    value={customerInfo.billingAddress.postal_code}
                    onChange={(e) => updateCustomerInfo('billingAddress.postal_code', e.target.value.toUpperCase())}
                    className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                      formErrors.postal_code ? 'border-red-300' : 'border-grey-300'
                    }`}
                    placeholder="SW1A 1AA"
                    required
                  />
                  {formErrors.postal_code && (
                    <p className="text-sm text-red-600 mt-1">{formErrors.postal_code}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div>
            <label className="block text-sm font-medium text-grey-700 mb-2">
              Payment Information
            </label>
            <div className={`border rounded-lg p-3 bg-white ${
              formErrors.card ? 'border-red-300' : 'border-grey-300'
            }`}>
              <CardElement 
                options={cardElementOptions}
                onChange={(e) => {
                  setCardComplete(e.complete);
                  if (e.error) {
                    setFormErrors(prev => ({ ...prev, card: e.error!.message }));
                  } else {
                    setFormErrors(prev => ({ ...prev, card: '' }));
                  }
                }}
              />
            </div>
            {formErrors.card && (
              <p className="text-sm text-red-600 mt-1">{formErrors.card}</p>
            )}
          </div>

          {/* Cookie Policy Acceptance */}
          <div>
            <label className="flex items-start space-x-3 cursor-pointer">
              <div className="flex-shrink-0 mt-1">
                <input
                  type="checkbox"
                  checked={cookiePolicyAccepted}
                  onChange={(e) => {
                    setCookiePolicyAccepted(e.target.checked);
                    if (formErrors.cookiePolicy) {
                      setFormErrors(prev => ({ ...prev, cookiePolicy: '' }));
                    }
                  }}
                  className="h-5 w-5 accent-emerald-600 cursor-pointer border-2 border-gray-400 rounded focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1"
                  style={{ 
                    minWidth: '20px',
                    minHeight: '20px',
                    accentColor: '#059669',
                    transform: 'scale(1.1)'
                  }}
                  required
                />
              </div>
              <div className="text-sm">
                <span className="text-grey-700">
                  I accept the{' '}
                  <a
                    href="/cookies"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 hover:text-emerald-700 underline font-medium"
                  >
                    Cookie Policy
                  </a>
                  {' '}and understand how cookies are used to enhance my experience.
                </span>
                {formErrors.cookiePolicy && (
                  <p className="text-red-600 mt-1">{formErrors.cookiePolicy}</p>
                )}
              </div>
            </label>
          </div>

          {/* Error Display */}
          {error && (
            <div className="flex items-center p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
              <AlertCircle className="h-5 w-5 mr-3 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* Security Notice */}
          <div className="flex items-start p-4 bg-grey-50 rounded-lg border border-grey-200">
            <Shield className="h-5 w-5 text-grey-500 mr-3 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-grey-600">
              <p className="font-medium text-grey-700 mb-1">Secure Payment</p>
              <p>
                Your payment is secured by Stripe with 256-bit SSL encryption. 
                We never store your card details on our servers.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              disabled={processing}
              className="flex-1 px-4 py-3 text-grey-700 bg-grey-100 rounded-lg hover:bg-grey-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-grey-500 focus:ring-offset-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!stripe || processing || loading || !validateForm()}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
            >
              {processing ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Processing...
                </div>
              ) : loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Loading...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Pay £{amount.toFixed(2)}
                </div>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function PaymentForm(props: PaymentFormProps) {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm {...props} />
    </Elements>
  );
}

// Payment success component
export function PaymentSuccess({ 
  planType, 
  amount, 
  onClose 
}: { 
  planType: string; 
  amount: number; 
  onClose: () => void; 
}) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-grey-900 mb-3">Payment Successful!</h3>
        <p className="text-grey-600 mb-6">
          Your {planType} plan (£{amount.toFixed(2)}) is now active. 
          You'll receive a confirmation email shortly.
        </p>
        <button
          onClick={onClose}
          className="w-full px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          Continue to Dashboard
        </button>
      </div>
    </div>
  );
}
