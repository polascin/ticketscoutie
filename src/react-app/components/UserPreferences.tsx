import { useState, useEffect } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { 
  Save, 
  User, 
  CreditCard, 
  MapPin, 
  Shield, 
  Zap,
  AlertCircle,
  CheckCircle,
  Eye,
  EyeOff,
  Smartphone
} from 'lucide-react';
import PhoneVerification from './PhoneVerification';
import type { MochaUser } from '@/shared/types';

interface UserPreferences {
  full_name: string;
  email: string;
  phone: string;
  address_line1: string;
  address_line2: string;
  city: string;
  postal_code: string;
  country: string;
  preferred_payment_method: 'card' | 'paypal' | 'bank_transfer';
  budget_limit: number;
  max_ticket_price: number;
  preferred_seating_sections: string;
  auto_fill_enabled: boolean;
  auto_registration_enabled: boolean;
  auto_purchase_enabled: boolean;
  purchase_confirmation_required: boolean;
  phone_verified: boolean;
}

export default function UserPreferences() {
  const { user } = useAuth();
  const typedUser = user as MochaUser | null;
  const [preferences, setPreferences] = useState<UserPreferences>({
    full_name: '',
    email: '',
    phone: '',
    address_line1: '',
    address_line2: '',
    city: '',
    postal_code: '',
    country: 'United Kingdom',
    preferred_payment_method: 'card',
    budget_limit: 0,
    max_ticket_price: 0,
    preferred_seating_sections: '',
    auto_fill_enabled: true,
    auto_registration_enabled: false,
    auto_purchase_enabled: false,
    purchase_confirmation_required: true,
    phone_verified: false
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSensitiveFields, setShowSensitiveFields] = useState(false);

  useEffect(() => {
    if (typedUser) {
      loadPreferences();
    }
  }, [typedUser]);

  const loadPreferences = async () => {
    try {
      const response = await fetch('/api/preferences');
      if (response.ok) {
        const data = await response.json();
        setPreferences({
          full_name: data.full_name || '',
          email: data.email || typedUser?.email || '',
          phone: data.phone || '',
          address_line1: data.address_line1 || '',
          address_line2: data.address_line2 || '',
          city: data.city || '',
          postal_code: data.postal_code || '',
          country: data.country || 'United Kingdom',
          preferred_payment_method: data.preferred_payment_method || 'card',
          budget_limit: data.budget_limit || 0,
          max_ticket_price: data.max_ticket_price || 0,
          preferred_seating_sections: data.preferred_seating_sections || '',
          auto_fill_enabled: data.auto_fill_enabled ?? true,
          auto_registration_enabled: data.auto_registration_enabled ?? false,
          auto_purchase_enabled: data.auto_purchase_enabled ?? false,
          purchase_confirmation_required: data.purchase_confirmation_required ?? true,
          phone_verified: data.phone_verified ?? false
        });
      }
    } catch (error) {
      console.error('Failed to load preferences:', error);
      setError('Failed to load preferences');
    } finally {
      setLoading(false);
    }
  };

  const savePreferences = async () => {
    setSaving(true);
    setError(null);
    
    try {
      const response = await fetch('/api/preferences', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preferences)
      });

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to save preferences');
      }
    } catch (error) {
      console.error('Failed to save preferences:', error);
      setError('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const updatePreference = (key: keyof UserPreferences, value: any) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
    if (error) setError(null);
  };

  const handlePhoneUpdate = (newPhone: string) => {
    updatePreference('phone', newPhone);
  };

  const handlePhoneVerificationComplete = () => {
    updatePreference('phone_verified', true);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Quick-Buy Setup</h2>
          <p className="text-gray-600 mt-1">
            Configure your details for faster ticket purchases and automated buying
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          {success && (
            <div className="flex items-center px-3 py-2 bg-green-50 text-green-700 rounded-lg border border-green-200">
              <CheckCircle className="h-4 w-4 mr-2" />
              Preferences saved
            </div>
          )}
          
          <button
            onClick={savePreferences}
            disabled={saving}
            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Preferences
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="flex items-center p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
          <AlertCircle className="h-5 w-5 mr-3" />
          {error}
        </div>
      )}

      {/* Personal Information */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <User className="h-5 w-5 mr-2" />
          Personal Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              value={preferences.full_name}
              onChange={(e) => updatePreference('full_name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Enter your full name"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input
              type="email"
              value={preferences.email}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed"
            />
            <p className="text-xs text-gray-500 mt-1">Email is managed by your Google account</p>
          </div>
        </div>
      </div>

      {/* Phone Verification */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Smartphone className="h-5 w-5 mr-2" />
          International Phone Number & Verification
        </h3>
        
        <PhoneVerification
          phoneNumber={preferences.phone}
          isVerified={preferences.phone_verified}
          onPhoneUpdate={handlePhoneUpdate}
          onVerificationComplete={handlePhoneVerificationComplete}
        />
      </div>

      {/* Address Information */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <MapPin className="h-5 w-5 mr-2" />
          Address Information
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 1</label>
            <input
              type="text"
              value={preferences.address_line1}
              onChange={(e) => updatePreference('address_line1', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Street address"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 2 (Optional)</label>
            <input
              type="text"
              value={preferences.address_line2}
              onChange={(e) => updatePreference('address_line2', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Apartment, suite, etc."
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
              <input
                type="text"
                value={preferences.city}
                onChange={(e) => updatePreference('city', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Postal Code</label>
              <input
                type="text"
                value={preferences.postal_code}
                onChange={(e) => updatePreference('postal_code', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
              <select
                value={preferences.country}
                onChange={(e) => updatePreference('country', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="United Kingdom">United Kingdom</option>
                <option value="Ireland">Ireland</option>
                <option value="Germany">Germany</option>
                <option value="France">France</option>
                <option value="Spain">Spain</option>
                <option value="Italy">Italy</option>
                <option value="Netherlands">Netherlands</option>
                <option value="Belgium">Belgium</option>
                <option value="Portugal">Portugal</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Preferences */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <CreditCard className="h-5 w-5 mr-2" />
          Payment Preferences
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Payment Method</label>
            <select
              value={preferences.preferred_payment_method}
              onChange={(e) => updatePreference('preferred_payment_method', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="card">Credit/Debit Card</option>
              <option value="paypal">PayPal</option>
              <option value="bank_transfer">Bank Transfer</option>
            </select>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Budget Limit (£)</label>
              <input
                type="number"
                min="0"
                step="10"
                value={preferences.budget_limit}
                onChange={(e) => updatePreference('budget_limit', parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="0 (no limit)"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Maximum Ticket Price (£)</label>
              <input
                type="number"
                min="0"
                step="5"
                value={preferences.max_ticket_price}
                onChange={(e) => updatePreference('max_ticket_price', parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="0 (no limit)"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Seating Sections</label>
            <input
              type="text"
              value={preferences.preferred_seating_sections}
              onChange={(e) => updatePreference('preferred_seating_sections', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="e.g. Main Stand, Family Section, Away End"
            />
            <p className="text-xs text-gray-500 mt-1">Separate multiple sections with commas</p>
          </div>
        </div>
      </div>

      {/* Automation Settings */}
      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Zap className="h-5 w-5 mr-2 text-purple-600" />
            Automation Settings
          </h3>
          
          <button
            onClick={() => setShowSensitiveFields(!showSensitiveFields)}
            className="flex items-center text-sm text-purple-600 hover:text-purple-700 font-medium"
          >
            {showSensitiveFields ? <EyeOff className="h-4 w-4 mr-1" /> : <Eye className="h-4 w-4 mr-1" />}
            {showSensitiveFields ? 'Hide' : 'Show'} Advanced Settings
          </button>
        </div>
        
        <div className="space-y-4">
          {/* Auto Fill */}
          <label className="flex items-start space-x-3 cursor-pointer">
            <div className="relative pt-0.5">
              <input
                type="checkbox"
                checked={preferences.auto_fill_enabled}
                onChange={(e) => updatePreference('auto_fill_enabled', e.target.checked)}
                className="sr-only"
              />
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                preferences.auto_fill_enabled 
                  ? 'bg-emerald-600 border-emerald-600' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}>
                {preferences.auto_fill_enabled && <CheckCircle className="h-3 w-3 text-white" />}
              </div>
            </div>
            <div>
              <div className="font-medium text-gray-900">Auto-Fill Forms</div>
              <div className="text-sm text-gray-600">Automatically fill in your details when purchasing tickets</div>
            </div>
          </label>

          {showSensitiveFields && (
            <>
              {/* Auto Registration */}
              <label className="flex items-start space-x-3 cursor-pointer">
                <div className="relative pt-0.5">
                  <input
                    type="checkbox"
                    checked={preferences.auto_registration_enabled}
                    onChange={(e) => updatePreference('auto_registration_enabled', e.target.checked)}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                    preferences.auto_registration_enabled 
                      ? 'bg-orange-600 border-orange-600' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}>
                    {preferences.auto_registration_enabled && <CheckCircle className="h-3 w-3 text-white" />}
                  </div>
                </div>
                <div>
                  <div className="font-medium text-gray-900 flex items-center">
                    Auto-Registration on Platforms
                    <Shield className="h-4 w-4 ml-2 text-orange-600" />
                  </div>
                  <div className="text-sm text-gray-600">Automatically create accounts on ticket platforms using your details</div>
                  <div className="text-xs text-orange-600 mt-1">⚠️ This will use your personal information to register on external sites</div>
                </div>
              </label>

              {/* Auto Purchase */}
              <label className="flex items-start space-x-3 cursor-pointer">
                <div className="relative pt-0.5">
                  <input
                    type="checkbox"
                    checked={preferences.auto_purchase_enabled}
                    onChange={(e) => updatePreference('auto_purchase_enabled', e.target.checked)}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                    preferences.auto_purchase_enabled 
                      ? 'bg-red-600 border-red-600' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}>
                    {preferences.auto_purchase_enabled && <CheckCircle className="h-3 w-3 text-white" />}
                  </div>
                </div>
                <div>
                  <div className="font-medium text-gray-900 flex items-center">
                    Automated Ticket Purchasing
                    <AlertCircle className="h-4 w-4 ml-2 text-red-600" />
                  </div>
                  <div className="text-sm text-gray-600">Automatically purchase tickets when they become available within your budget</div>
                  <div className="text-xs text-red-600 mt-1">🔴 HIGH RISK: This will make real purchases with your payment method</div>
                </div>
              </label>

              {/* Purchase Confirmation */}
              {preferences.auto_purchase_enabled && (
                <label className="flex items-start space-x-3 cursor-pointer ml-8">
                  <div className="relative pt-0.5">
                    <input
                      type="checkbox"
                      checked={preferences.purchase_confirmation_required}
                      onChange={(e) => updatePreference('purchase_confirmation_required', e.target.checked)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                      preferences.purchase_confirmation_required 
                        ? 'bg-emerald-600 border-emerald-600' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}>
                      {preferences.purchase_confirmation_required && <CheckCircle className="h-3 w-3 text-white" />}
                    </div>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Require Purchase Confirmation</div>
                    <div className="text-sm text-gray-600">Send confirmation before completing automatic purchases</div>
                  </div>
                </label>
              )}
            </>
          )}
        </div>

        {showSensitiveFields && (
          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-start">
              <AlertCircle className="h-5 w-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-amber-800">
                <p className="font-medium mb-1">Important Security Notice</p>
                <p>
                  Advanced automation features involve sharing your personal information with external ticket platforms 
                  and potentially making financial transactions on your behalf. Only enable these features if you understand 
                  and accept the associated risks. We recommend keeping "Require Purchase Confirmation" enabled.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
