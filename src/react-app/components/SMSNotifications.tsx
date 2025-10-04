import { useState, useEffect } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { 
  MessageSquare, 
  Check, 
  X, 
  Bell, 
  Smartphone, 
  AlertCircle,
  Settings,
  Phone,
  Crown
} from 'lucide-react';
import type { MochaUser } from '@/shared/types';

interface SMSSettings {
  sms_notifications_enabled: boolean;
  phone: string;
  phone_verified: boolean;
  current_plan: string;
  notification_preferences: {
    availability_alerts: boolean;
    price_drop_alerts: boolean;
    high_demand_alerts: boolean;
    purchase_confirmations: boolean;
    system_notifications: boolean;
  };
}

export default function SMSNotifications() {
  const { user } = useAuth();
  const typedUser = user as MochaUser | null;
  const [settings, setSettings] = useState<SMSSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testingSMS, setTestingSMS] = useState(false);

  useEffect(() => {
    if (typedUser) {
      loadSMSSettings();
    }
  }, [typedUser]);

  const loadSMSSettings = async () => {
    try {
      const response = await fetch('/api/sms/settings');
      if (response.ok) {
        const data = await response.json();
        setSettings(data);
      }
    } catch (error) {
      console.error('Failed to load SMS settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateSMSSettings = async (updates: Partial<SMSSettings>) => {
    setSaving(true);
    try {
      const response = await fetch('/api/sms/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (response.ok) {
        await loadSMSSettings();
      }
    } catch (error) {
      console.error('Failed to update SMS settings:', error);
    } finally {
      setSaving(false);
    }
  };

  const sendTestSMS = async () => {
    setTestingSMS(true);
    try {
      const response = await fetch('/api/sms/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      if (response.ok) {
        alert('Test SMS sent successfully! Check your phone.');
      } else {
        const error = await response.json();
        alert(`Failed to send test SMS: ${error.message}`);
      }
    } catch (error) {
      console.error('Failed to send test SMS:', error);
      alert('Failed to send test SMS. Please try again.');
    } finally {
      setTestingSMS(false);
    }
  };

  const toggleNotificationPreference = (key: keyof SMSSettings['notification_preferences']) => {
    if (!settings) return;
    
    const updated = {
      ...settings,
      notification_preferences: {
        ...settings.notification_preferences,
        [key]: !settings.notification_preferences[key]
      }
    };
    
    setSettings(updated);
    updateSMSSettings({ notification_preferences: updated.notification_preferences });
  };

  const canUseSMS = (plan: string): boolean => {
    return ['pro', 'premium'].includes(plan.toLowerCase());
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (!settings) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">SMS Notifications</h3>
        <p className="text-gray-600">Unable to load SMS settings.</p>
      </div>
    );
  }

  const smsAvailable = canUseSMS(settings.current_plan);

  return (
    <div className="space-y-6">
      {/* SMS Status Overview */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className={`p-3 rounded-lg ${
              settings.sms_notifications_enabled && smsAvailable 
                ? 'bg-emerald-50 text-emerald-600' 
                : 'bg-gray-50 text-gray-400'
            }`}>
              <MessageSquare className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-xl font-semibold text-gray-900">SMS Notifications</h3>
              <p className="text-gray-600">
                {smsAvailable 
                  ? settings.sms_notifications_enabled 
                    ? 'SMS notifications are enabled' 
                    : 'SMS notifications are available'
                  : 'SMS notifications require Pro plan'
                }
              </p>
            </div>
          </div>

          {smsAvailable && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Enable SMS</span>
              <button
                onClick={() => updateSMSSettings({ 
                  sms_notifications_enabled: !settings.sms_notifications_enabled 
                })}
                disabled={saving || !settings.phone_verified}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                  settings.sms_notifications_enabled 
                    ? 'bg-emerald-600' 
                    : 'bg-gray-200'
                } ${!settings.phone_verified ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.sms_notifications_enabled ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
          )}
        </div>

        {/* Plan Upgrade Notice */}
        {!smsAvailable && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <Crown className="h-5 w-5 text-amber-600 mt-0.5 mr-3" />
              <div>
                <h4 className="font-medium text-amber-800 mb-1">SMS Notifications - Pro Feature</h4>
                <p className="text-sm text-amber-700 mb-3">
                  Upgrade to Pro or Premium plan to receive instant SMS alerts for ticket availability, 
                  price drops, and purchase confirmations.
                </p>
                <a
                  href="/pricing"
                  className="inline-flex items-center text-sm font-medium text-amber-600 hover:text-amber-700"
                >
                  View Pro Plans →
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Phone Verification Status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Phone Number</p>
                <p className="font-semibold text-gray-900">
                  {settings.phone || 'Not provided'}
                </p>
              </div>
              <Phone className="h-6 w-6 text-gray-400" />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Verification</p>
                <div className="flex items-center space-x-1">
                  {settings.phone_verified ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span className="text-emerald-600 font-medium">Verified</span>
                    </>
                  ) : (
                    <>
                      <X className="h-4 w-4 text-red-600" />
                      <span className="text-red-600 font-medium">Unverified</span>
                    </>
                  )}
                </div>
              </div>
              <Smartphone className="h-6 w-6 text-gray-400" />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Current Plan</p>
                <p className="font-semibold text-gray-900 capitalize">{settings.current_plan}</p>
              </div>
              <Bell className="h-6 w-6 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Phone Setup Required */}
        {(!settings.phone || !settings.phone_verified) && (
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start">
              <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
              <div>
                <h4 className="font-medium text-blue-800 mb-1">Phone Setup Required</h4>
                <p className="text-sm text-blue-700 mb-3">
                  To receive SMS notifications, please verify your phone number in the Quick-Buy Setup section.
                </p>
                <a
                  href="/dashboard?tab=preferences"
                  className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  <Settings className="h-4 w-4 mr-1" />
                  Setup Phone Number
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SMS Notification Preferences */}
      {smsAvailable && settings.phone_verified && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">SMS Notification Preferences</h3>
          
          <div className="space-y-4">
            {[
              { 
                key: 'availability_alerts', 
                title: 'Ticket Availability Alerts', 
                description: 'Get notified when tickets become available for your tracked matches',
                icon: Bell 
              },
              { 
                key: 'price_drop_alerts', 
                title: 'Price Drop Alerts', 
                description: 'Receive SMS when ticket prices drop below your threshold',
                icon: MessageSquare 
              },
              { 
                key: 'high_demand_alerts', 
                title: 'High Demand Match Alerts', 
                description: 'Instant notifications for high-demand matches and limited availability',
                icon: AlertCircle 
              },
              { 
                key: 'purchase_confirmations', 
                title: 'Purchase Confirmations', 
                description: 'SMS confirmations for automated and manual ticket purchases',
                icon: Check 
              },
              { 
                key: 'system_notifications', 
                title: 'System Notifications', 
                description: 'Important account and service updates via SMS',
                icon: Settings 
              }
            ].map((pref) => {
              const Icon = pref.icon;
              const isEnabled = settings.notification_preferences[pref.key as keyof typeof settings.notification_preferences];
              
              return (
                <div key={pref.key} className="flex items-start justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start">
                    <div className={`p-2 rounded-lg mr-3 ${
                      isEnabled ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">{pref.title}</h4>
                      <p className="text-sm text-gray-600">{pref.description}</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => toggleNotificationPreference(pref.key as any)}
                    disabled={!settings.sms_notifications_enabled || saving}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                      isEnabled ? 'bg-emerald-600' : 'bg-gray-200'
                    } ${!settings.sms_notifications_enabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Test SMS */}
          {settings.sms_notifications_enabled && (
            <div className="mt-6 p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Test SMS Delivery</h4>
                  <p className="text-sm text-gray-600">
                    Send a test message to {settings.phone} to verify SMS delivery is working
                  </p>
                </div>
                <button
                  onClick={sendTestSMS}
                  disabled={testingSMS}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {testingSMS ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Send Test SMS
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SMS Delivery Status */}
      {smsAvailable && settings.sms_notifications_enabled && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent SMS Activity</h3>
          
          <div className="text-center py-8 text-gray-500">
            <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p>No recent SMS activity to display.</p>
            <p className="text-sm mt-1">SMS delivery history will appear here once you start receiving notifications.</p>
          </div>
        </div>
      )}
    </div>
  );
}
