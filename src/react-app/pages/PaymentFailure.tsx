import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { XCircle, ArrowLeft, RefreshCw, CreditCard, HelpCircle } from 'lucide-react';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function PaymentFailure() {
  const [searchParams] = useSearchParams();
  const [errorDetails, setErrorDetails] = useState<{
    code?: string;
    message?: string;
    decline_code?: string;
  }>({});

  const error = searchParams.get('error');
  const paymentIntentId = searchParams.get('payment_intent');

  useEffect(() => {
    if (paymentIntentId) {
      loadErrorDetails();
    } else if (error) {
      setErrorDetails({ message: decodeURIComponent(error) });
    }
  }, [paymentIntentId, error]);

  const loadErrorDetails = async () => {
    try {
      const response = await fetch(`/api/payments/error-details?payment_intent=${paymentIntentId}`);
      if (response.ok) {
        const data = await response.json();
        setErrorDetails(data);
      }
    } catch (err) {
      console.error('Failed to load error details:', err);
    }
  };

  const getErrorMessage = () => {
    const { code, message, decline_code } = errorDetails;
    
    if (decline_code) {
      switch (decline_code) {
        case 'insufficient_funds':
          return 'Your card has insufficient funds. Please try a different payment method.';
        case 'card_declined':
          return 'Your card was declined. Please contact your bank or try a different card.';
        case 'expired_card':
          return 'Your card has expired. Please use a different card.';
        case 'incorrect_cvc':
          return 'The security code (CVC) you entered is incorrect.';
        case 'processing_error':
          return 'A processing error occurred. Please try again.';
        default:
          return 'Your card was declined. Please try a different payment method.';
      }
    }
    
    if (code) {
      switch (code) {
        case 'card_declined':
          return 'Your card was declined. Please contact your bank or try a different card.';
        case 'expired_card':
          return 'Your card has expired. Please use a different card.';
        case 'incorrect_cvc':
          return 'The security code (CVC) you entered is incorrect.';
        case 'processing_error':
          return 'A processing error occurred. Please try again.';
        default:
          return message || 'An unexpected error occurred during payment.';
      }
    }
    
    return message || 'Your payment could not be processed. Please try again.';
  };

  const troubleshootingTips = [
    'Ensure your card details are entered correctly',
    'Check that your card has sufficient funds',
    'Verify that your card is enabled for online purchases',
    'Try using a different card or payment method',
    'Contact your bank if the problem persists'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          {/* Error Icon */}
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <XCircle className="h-10 w-10 text-red-600" />
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Payment Failed
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We couldn't process your payment. Don't worry, no charges were made to your account.
          </p>
        </div>

        {/* Error Details Card */}
        <div className="bg-white rounded-xl shadow-sm border border-red-200 p-8 mb-12">
          <div className="flex items-center mb-6">
            <XCircle className="h-6 w-6 text-red-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">What went wrong?</h2>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{getErrorMessage()}</p>
          </div>

          {errorDetails.code && (
            <div className="text-sm text-gray-600">
              <p><strong>Error Code:</strong> {errorDetails.code}</p>
              {paymentIntentId && (
                <p className="font-mono break-all mt-1">
                  <strong>Payment ID:</strong> {paymentIntentId}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Troubleshooting Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-12">
          <div className="flex items-center mb-6">
            <HelpCircle className="h-6 w-6 text-blue-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Troubleshooting Tips</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Common Solutions</h3>
              <ul className="space-y-2">
                {troubleshootingTips.map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-600 text-sm">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Alternative Payment Methods</h3>
              <div className="space-y-3">
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <CreditCard className="h-5 w-5 text-gray-500 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">Different Card</p>
                    <p className="text-sm text-gray-600">Try using a different credit or debit card</p>
                  </div>
                </div>
                
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <div className="w-5 h-5 bg-blue-600 rounded mr-3 flex items-center justify-center">
                    <span className="text-xs text-white font-bold">PP</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">PayPal</p>
                    <p className="text-sm text-gray-600">Pay securely with your PayPal account</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            to="/pricing"
            className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all"
          >
            <RefreshCw className="h-5 w-5 mr-2" />
            Try Payment Again
          </Link>
          
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Home
          </Link>
        </div>

        {/* Support Contact */}
        <div className="text-center p-6 bg-gray-100 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-2">Still Having Issues?</h3>
          <p className="text-gray-600 mb-4">
            Our support team is here to help you get started with TicketScout.
          </p>
          <div className="space-y-2 text-sm text-gray-600">
            <p>📧 Email: support@ticketscout.com</p>
            <p>📞 Phone: +44 20 7123 4567</p>
            <p>💬 Live chat available 9am-6pm GMT</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
