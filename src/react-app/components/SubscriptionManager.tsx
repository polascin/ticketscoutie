import { useState, useEffect } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { 
  CreditCard, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  RefreshCw, 
  X,
  Clock
} from 'lucide-react';
import type { MochaUser } from '@/shared/types';

interface Subscription {
  id: number;
  plan_type: string;
  billing_cycle: string;
  amount: number;
  currency: string;
  payment_status: 'pending' | 'confirmed' | 'failed' | 'expired';
  expires_at: string;
  created_at: string;
  payment_method: string;
  payment_reference: string;
}

export default function SubscriptionManager() {
  const { user } = useAuth();
  const typedUser = user as MochaUser | null;
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typedUser) {
      loadSubscriptions();
    }
  }, [typedUser]);

  const loadSubscriptions = async () => {
    try {
      const response = await fetch('/api/user/subscriptions');
      if (response.ok) {
        const data = await response.json();
        setSubscriptions(data);
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'Failed to load subscriptions');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: currency.toUpperCase()
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'expired':
        return 'bg-grey-100 text-grey-800 border-grey-200';
      default:
        return 'bg-grey-100 text-grey-800 border-grey-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4" />;
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'failed':
        return <X className="h-4 w-4" />;
      case 'expired':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getCurrentSubscription = () => {
    return subscriptions.find(sub => 
      sub.payment_status === 'confirmed' && 
      new Date(sub.expires_at) > new Date()
    );
  };

  const currentSub = getCurrentSubscription();

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
        <div className="flex items-center justify-center py-8">
          <RefreshCw className="h-8 w-8 animate-spin text-emerald-600" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
        <div className="flex items-center p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
          <AlertCircle className="h-5 w-5 mr-3 flex-shrink-0" />
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Current Subscription */}
      {currentSub ? (
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-grey-900 flex items-center">
              <CheckCircle className="h-6 w-6 text-emerald-600 mr-3" />
              Active Subscription
            </h3>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              <CheckCircle className="h-4 w-4 mr-1" />
              Active
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="text-sm font-medium text-grey-500 uppercase tracking-wide mb-2">Plan Details</h4>
              <p className="text-lg font-semibold text-grey-900">TicketScout {currentSub.plan_type}</p>
              <p className="text-grey-600 capitalize">{currentSub.billing_cycle} billing</p>
            </div>

            <div>
              <h4 className="text-sm font-medium text-grey-500 uppercase tracking-wide mb-2">Amount</h4>
              <p className="text-lg font-semibold text-grey-900">
                {formatCurrency(currentSub.amount, currentSub.currency)}
              </p>
              <p className="text-grey-600">per {currentSub.billing_cycle === 'yearly' ? 'year' : 'month'}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium text-grey-500 uppercase tracking-wide mb-2">Next Billing</h4>
              <p className="text-lg font-semibold text-grey-900">
                {formatDate(currentSub.expires_at)}
              </p>
              <p className="text-grey-600">Auto-renewal</p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between pt-4 border-t border-emerald-200">
            <div className="flex items-center text-sm text-grey-600">
              <CreditCard className="h-4 w-4 mr-2" />
              <span>Payment via {currentSub.payment_method.replace('_', ' ')}</span>
            </div>
            <button className="px-4 py-2 text-emerald-700 bg-emerald-100 rounded-lg hover:bg-emerald-200 transition-colors">
              Manage Subscription
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
          <div className="text-center py-8">
            <CreditCard className="h-12 w-12 text-grey-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-grey-900 mb-2">No Active Subscription</h3>
            <p className="text-grey-600 mb-6">Choose a plan to start tracking tickets and never miss a match.</p>
            <a
              href="/pricing"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all"
            >
              View Pricing Plans
            </a>
          </div>
        </div>
      )}

      {/* Subscription History */}
      {subscriptions.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
          <h3 className="text-lg font-semibold text-grey-900 mb-4 flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Subscription History
          </h3>

          <div className="space-y-4">
            {subscriptions.map((subscription) => (
              <div
                key={subscription.id}
                className="flex items-center justify-between p-4 bg-grey-50 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-grey-200 rounded-lg flex items-center justify-center">
                    <CreditCard className="h-5 w-5 text-grey-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-grey-900">
                      TicketScout {subscription.plan_type}
                    </h4>
                    <p className="text-sm text-grey-600">
                      {formatDate(subscription.created_at)} • {subscription.billing_cycle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span className="font-semibold text-grey-900">
                    {formatCurrency(subscription.amount, subscription.currency)}
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(subscription.payment_status)}`}>
                    {getStatusIcon(subscription.payment_status)}
                    <span className="ml-1 capitalize">{subscription.payment_status}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
