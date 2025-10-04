import { useState, useEffect } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { 
  Crown, 
  Zap, 
  CheckCircle, 
  AlertCircle, 
  Calendar,
  Bell,
  MessageSquare,
  CreditCard,
  Settings
} from 'lucide-react';
import type { MochaUser } from '@/shared/types';

interface UserPlan {
  current_plan: 'free' | 'basic' | 'pro' | 'premium';
  plan_expires_at: string | null;
  trial_started_at: string | null;
  trial_expires_at: string | null;
  monthly_alert_count: number;
  monthly_alert_reset_date: string | null;
  sms_notifications_enabled: boolean;
  email_notifications_enabled: boolean;
  advance_notification_hours: number;
}

interface PlanLimits {
  maxAlerts: number | null; // null = unlimited
  smsNotifications: boolean;
  priceTracking: boolean;
  autoRegistration: boolean;
  autoPurchasing: boolean;
  advanceNotifications: boolean;
  prioritySupport: boolean;
}

export default function PlanManager() {
  const { user } = useAuth();
  const typedUser = user as MochaUser | null;
  const [userPlan, setUserPlan] = useState<UserPlan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typedUser) {
      loadUserPlan();
    }
  }, [typedUser]);

  const loadUserPlan = async () => {
    try {
      const response = await fetch('/api/user/plan');
      if (response.ok) {
        const data = await response.json();
        setUserPlan(data);
      }
    } catch (error) {
      console.error('Failed to load user plan:', error);
    } finally {
      setLoading(false);
    }
  };

  const startFreeTrial = async (planType: 'basic' | 'pro') => {
    try {
      const response = await fetch('/api/user/start-trial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan_type: planType })
      });

      if (response.ok) {
        await loadUserPlan();
      }
    } catch (error) {
      console.error('Failed to start trial:', error);
    }
  };

  const getPlanLimits = (planType: string): PlanLimits => {
    switch (planType) {
      case 'basic':
        return {
          maxAlerts: 3,
          smsNotifications: false,
          priceTracking: false,
          autoRegistration: false,
          autoPurchasing: false,
          advanceNotifications: false,
          prioritySupport: false
        };
      case 'pro':
        return {
          maxAlerts: null,
          smsNotifications: true,
          priceTracking: true,
          autoRegistration: true,
          autoPurchasing: true,
          advanceNotifications: true,
          prioritySupport: true
        };
      case 'premium':
        return {
          maxAlerts: null,
          smsNotifications: true,
          priceTracking: true,
          autoRegistration: true,
          autoPurchasing: true,
          advanceNotifications: true,
          prioritySupport: true
        };
      default:
        return {
          maxAlerts: 0,
          smsNotifications: false,
          priceTracking: false,
          autoRegistration: false,
          autoPurchasing: false,
          advanceNotifications: false,
          prioritySupport: false
        };
    }
  };

  const isTrialActive = (plan: UserPlan): boolean => {
    if (!plan.trial_expires_at) return false;
    return new Date() < new Date(plan.trial_expires_at);
  };

  const isPlanActive = (plan: UserPlan): boolean => {
    if (isTrialActive(plan)) return true;
    if (!plan.plan_expires_at) return plan.current_plan === 'free';
    return new Date() < new Date(plan.plan_expires_at);
  };

  const getDaysRemaining = (expiryDate: string | null): number => {
    if (!expiryDate) return 0;
    const diff = new Date(expiryDate).getTime() - new Date().getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const formatDate = (dateString: string | null): string => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getPlanIcon = (planType: string) => {
    switch (planType) {
      case 'basic':
        return Bell;
      case 'pro':
        return Zap;
      case 'premium':
        return Crown;
      default:
        return Settings;
    }
  };

  const getPlanColor = (planType: string) => {
    switch (planType) {
      case 'basic':
        return 'text-slate-600 bg-slate-50';
      case 'pro':
        return 'text-emerald-600 bg-emerald-50';
      case 'premium':
        return 'text-purple-600 bg-purple-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (!userPlan) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Plan Information</h3>
        <p className="text-gray-600">Unable to load plan information.</p>
      </div>
    );
  }

  const planLimits = getPlanLimits(userPlan.current_plan);
  const PlanIcon = getPlanIcon(userPlan.current_plan);
  const trialActive = isTrialActive(userPlan);
  const planActive = isPlanActive(userPlan);

  return (
    <div className="space-y-6">
      {/* Current Plan Status */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className={`p-3 rounded-lg ${getPlanColor(userPlan.current_plan)}`}>
              <PlanIcon className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-xl font-semibold text-gray-900 capitalize">
                {userPlan.current_plan} Plan
              </h3>
              <p className="text-gray-600">
                {trialActive ? 'Free Trial Active' : planActive ? 'Active' : 'Expired'}
              </p>
            </div>
          </div>
          
          {trialActive && (
            <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
              Trial: {getDaysRemaining(userPlan.trial_expires_at)} days left
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Monthly Alerts</p>
                <p className="text-2xl font-bold text-gray-900">
                  {userPlan.monthly_alert_count}
                  {planLimits.maxAlerts && ` / ${planLimits.maxAlerts}`}
                </p>
              </div>
              <Bell className="h-8 w-8 text-gray-400" />
            </div>
            {userPlan.monthly_alert_reset_date && (
              <p className="text-xs text-gray-500 mt-1">
                Resets: {formatDate(userPlan.monthly_alert_reset_date)}
              </p>
            )}
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Notifications</p>
                <div className="flex items-center space-x-2">
                  {userPlan.email_notifications_enabled && (
                    <span className="text-sm text-emerald-600 font-medium">Email</span>
                  )}
                  {userPlan.sms_notifications_enabled && (
                    <span className="text-sm text-blue-600 font-medium">SMS</span>
                  )}
                </div>
              </div>
              <MessageSquare className="h-8 w-8 text-gray-400" />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {userPlan.advance_notification_hours}h advance notice
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Plan Expiry</p>
                <p className="text-lg font-semibold text-gray-900">
                  {trialActive 
                    ? formatDate(userPlan.trial_expires_at)
                    : formatDate(userPlan.plan_expires_at)
                  }
                </p>
              </div>
              <Calendar className="h-8 w-8 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Plan Features */}
        <div className="border-t border-gray-100 pt-4">
          <h4 className="font-medium text-gray-900 mb-3">Your Plan Features</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { key: 'alerts', label: planLimits.maxAlerts ? `${planLimits.maxAlerts} Alerts/Month` : 'Unlimited Alerts', enabled: true },
              { key: 'sms', label: 'SMS Notifications', enabled: planLimits.smsNotifications },
              { key: 'price', label: 'Price Tracking', enabled: planLimits.priceTracking },
              { key: 'auto', label: 'Auto Registration', enabled: planLimits.autoRegistration },
              { key: 'purchase', label: 'Auto Purchasing', enabled: planLimits.autoPurchasing },
              { key: 'advance', label: '48h Advance Notice', enabled: planLimits.advanceNotifications },
              { key: 'support', label: 'Priority Support', enabled: planLimits.prioritySupport },
              { key: 'mobile', label: 'Mobile Access', enabled: userPlan.current_plan !== 'free' },
              ...(userPlan.current_plan === 'premium' ? [
                { key: 'analytics', label: 'Advanced Analytics', enabled: true },
                { key: 'clients', label: 'Multiple Clients', enabled: true },
                { key: 'api', label: 'API Access', enabled: true },
                { key: 'manager', label: 'Dedicated Manager', enabled: true }
              ] : [])
            ].map((feature) => (
              <div key={feature.key} className="flex items-center space-x-2">
                {feature.enabled ? (
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                ) : (
                  <div className="h-4 w-4 rounded-full border-2 border-gray-300" />
                )}
                <span className={`text-sm ${feature.enabled ? 'text-gray-900' : 'text-gray-400'}`}>
                  {feature.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trial Offers for Free Users - Customer Role Only */}
      {userPlan.current_plan === 'free' && !userPlan.trial_started_at && typedUser?.role?.role_name !== 'Agent' && (
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-200">
          <div className="text-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Start Your Free Trial</h3>
            <p className="text-gray-600">Experience premium features with a 7-day free trial</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="text-center mb-3">
                <Bell className="h-8 w-8 text-slate-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-900">Basic Plan Trial</h4>
                <p className="text-sm text-gray-600">3 alerts per month</p>
              </div>
              <button
                onClick={() => startFreeTrial('basic')}
                className="w-full bg-slate-600 text-white py-2 px-4 rounded-lg hover:bg-slate-700 transition-colors"
              >
                Start Basic Trial
              </button>
            </div>
            
            <div className="bg-white rounded-lg p-4 border-2 border-emerald-200">
              <div className="text-center mb-3">
                <Zap className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-900">Pro Plan Trial</h4>
                <p className="text-sm text-gray-600">All premium features</p>
              </div>
              <button
                onClick={() => startFreeTrial('pro')}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-2 px-4 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all"
              >
                Start Pro Trial
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Agent Premium Plan Info for Free Agent Users */}
      {typedUser?.role?.role_name === 'Agent' && userPlan.current_plan === 'free' && (
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold mb-2">Agent Premium Plan Available</h3>
              <p className="text-purple-100 mb-4">
                As a verified agent, you have access to our premium features including multi-client management and advanced analytics
              </p>
            </div>
            <Crown className="h-12 w-12 text-purple-200" />
          </div>
          <a
            href="/pricing"
            className="inline-block bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Upgrade to Premium
          </a>
        </div>
      )}

      {/* Upgrade Prompt for Basic Users */}
      {userPlan.current_plan === 'basic' && !trialActive && (
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Upgrade to Pro</h3>
              <p className="text-emerald-100 mb-4">
                Unlock unlimited alerts, SMS notifications, and automated purchasing
              </p>
            </div>
            <Zap className="h-12 w-12 text-emerald-200" />
          </div>
          <a
            href="/pricing"
            className="inline-block bg-white text-emerald-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            View Pro Features
          </a>
        </div>
      )}

      {/* Expiry Warning */}
      {planActive && userPlan.plan_expires_at && getDaysRemaining(userPlan.plan_expires_at) <= 7 && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
          <div className="flex items-center">
            <AlertCircle className="h-5 w-5 text-orange-600 mr-3" />
            <div>
              <h4 className="font-medium text-orange-800">Plan Expiring Soon</h4>
              <p className="text-sm text-orange-700">
                Your {userPlan.current_plan} plan expires in {getDaysRemaining(userPlan.plan_expires_at)} days.
              </p>
            </div>
          </div>
          <div className="mt-3">
            <a
              href="/pricing"
              className="inline-flex items-center text-sm text-orange-600 hover:text-orange-700 font-medium"
            >
              <CreditCard className="h-4 w-4 mr-1" />
              Renew Subscription
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
