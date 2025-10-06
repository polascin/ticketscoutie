import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { CheckCircle, ArrowRight, CreditCard, Bell, Zap } from 'lucide-react';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

interface PaymentDetails {
  plan_type: string;
  billing_cycle: string;
  amount: number;
  payment_intent_id: string;
  expires_at: string;
}

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails | null>(null);
  const [loading, setLoading] = useState(true);

  const paymentIntentId = searchParams.get('payment_intent');

  useEffect(() => {
    if (paymentIntentId) {
      loadPaymentDetails();
    }
  }, [paymentIntentId]);

  const loadPaymentDetails = async () => {
    try {
      const response = await fetch(`/api/payments/details?payment_intent=${paymentIntentId}`);
      if (response.ok) {
        const data = await response.json();
        setPaymentDetails(data);
      }
    } catch (error) {
      console.error('Failed to load payment details:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Payment Successful!
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Welcome to TicketScout! Your subscription is now active and you have full access to all features.
          </p>
        </div>

        {/* Payment Details Card */}
        {paymentDetails && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">Subscription Details</h2>
              <div className="flex items-center text-green-600">
                <CheckCircle className="h-5 w-5 mr-2" />
                <span className="font-medium">Active</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Plan Details</h3>
                  <p className="text-lg font-semibold text-gray-900 mt-1">
                    TicketScout {paymentDetails.plan_type}
                  </p>
                  <p className="text-gray-600 capitalize">{paymentDetails.billing_cycle} billing</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Amount Paid</h3>
                  <p className="text-lg font-semibold text-gray-900 mt-1">
                    {formatCurrency(paymentDetails.amount)}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Payment ID</h3>
                  <p className="text-sm font-mono text-gray-700 mt-1 break-all">
                    {paymentDetails.payment_intent_id}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Next Billing Date</h3>
                  <p className="text-lg font-semibold text-gray-900 mt-1">
                    {formatDate(paymentDetails.expires_at)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* What's Next Section */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-8 mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">What's Next?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Bell className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Set Up Alerts</h3>
                <p className="text-gray-600 text-sm">
                  Configure alerts for your favourite teams and matches to never miss ticket releases.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CreditCard className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Complete Profile</h3>
                <p className="text-gray-600 text-sm">
                  Add your preferences and payment details for faster ticket purchases.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Enable Automation</h3>
                <p className="text-gray-600 text-sm">
                  Set up automated features for the ultimate ticket monitoring experience.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all"
          >
            Go to Dashboard
            <ArrowRight className="h-5 w-5 ml-2" />
          </Link>
          
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            Browse Matches
          </Link>
        </div>

        {/* Receipt Notice */}
        <div className="text-center mt-12 p-6 bg-gray-100 rounded-lg">
          <p className="text-gray-600">
            📧 A receipt and subscription confirmation has been sent to your email address.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            If you don't receive it within a few minutes, please check your spam folder.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
