import { useState, useEffect } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { 
  User, 
  Mail, 
  Calendar, 
  Shield, 
  Settings, 
  Camera, 
  Save, 
  Loader2, 
  LogOut,
  ArrowLeft,
  Edit3,
  Check,
  X
} from 'lucide-react';
import { Link } from 'react-router';
import type { MochaUser } from '@/shared/types';
import PhoneVerification from '@/react-app/components/PhoneVerification';
import Footer from '@/react-app/components/Footer';

interface UserProfile {
  id?: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: string;
  created_at?: string;
  last_signed_in_at?: string;
  phone?: string;
  phone_verified?: boolean;
}

export default function Profile() {
  const { user, isPending, logout } = useAuth();
  const typedUser = user as MochaUser | null;
  const [profile, setProfile] = useState<UserProfile>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [preferences, setPreferences] = useState<any>({});

  useEffect(() => {
    if (typedUser) {
      setProfile({
        id: typedUser.id,
        email: typedUser.email,
        first_name: typedUser.google_user_data?.given_name || '',
        last_name: typedUser.google_user_data?.family_name || '',
        role: typedUser.role?.role_name || 'Customer',
        created_at: typedUser.created_at,
        last_signed_in_at: typedUser.last_signed_in_at
      });
      setLoading(false);
      loadPreferences();
    }
  }, [typedUser]);

  const loadPreferences = async () => {
    try {
      const response = await fetch('/api/preferences');
      if (response.ok) {
        const prefs = await response.json();
        setPreferences(prefs);
        setProfile(prev => ({
          ...prev,
          phone: prefs.phone,
          phone_verified: prefs.phone_verified
        }));
      }
    } catch (error) {
      console.error('Failed to load preferences:', error);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!profile.first_name?.trim()) {
      newErrors.first_name = 'First name is required';
    }

    if (!profile.last_name?.trim()) {
      newErrors.last_name = 'Last name is required';
    }

    if (profile.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const saveProfile = async () => {
    if (!validateForm()) {
      return;
    }

    setSaving(true);
    setErrors({});

    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: profile.first_name,
          last_name: profile.last_name
        }),
      });

      if (response.ok) {
        setSuccess(true);
        setEditing(false);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        const data = await response.json();
        setErrors({ general: data.error || 'Failed to save profile' });
      }
    } catch (error) {
      console.error('Failed to save profile:', error);
      setErrors({ general: 'Network error. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  const updateField = (field: keyof UserProfile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
    // Clear field error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handlePhoneUpdate = async (newPhone: string) => {
    try {
      const response = await fetch('/api/preferences', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...preferences,
          phone: newPhone
        }),
      });

      if (response.ok) {
        setProfile((prev: UserProfile) => ({ ...prev, phone: newPhone }));
        setPreferences((prev: any) => ({ ...prev, phone: newPhone }));
      }
    } catch (error) {
      console.error('Failed to update phone:', error);
    }
  };

  const handlePhoneVerificationComplete = async () => {
    // Reload preferences to get updated verification status
    await loadPreferences();
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleLogout = async () => {
    try {
      await logout();
      // Redirect will be handled by the auth system
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (isPending || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!typedUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <User className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600 mb-6">Please sign in to view your profile.</p>
          <Link
            to="/login"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colours"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <Link
                to="/dashboard"
                className="mr-4 p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colours"
              >
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
                <p className="text-gray-600">Manage your account information and settings</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Link
                to="/dashboard"
                className="inline-flex items-center px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colours"
              >
                <Settings className="h-4 w-4 mr-2" />
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-4 py-2 text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colours"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Profile Information Card */}
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <User className="h-6 w-6 mr-3 text-blue-600" />
                Profile Information
              </h2>
              
              <div className="flex items-center space-x-3">
                {success && (
                  <div className="flex items-center px-3 py-2 bg-green-50 text-green-700 rounded-lg border border-green-200">
                    <Check className="h-4 w-4 mr-2" />
                    Profile updated successfully
                  </div>
                )}
                
                {!editing ? (
                  <button
                    onClick={() => setEditing(true)}
                    className="inline-flex items-center px-4 py-2 text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colours"
                  >
                    <Edit3 className="h-4 w-4 mr-2" />
                    Edit Profile
                  </button>
                ) : (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={saveProfile}
                      disabled={saving}
                      className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colours"
                    >
                      {saving ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Save
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => {
                        setEditing(false);
                        setErrors({});
                        // Reset to original values
                        setProfile({
                          id: typedUser.id,
                          email: typedUser.email,
                          first_name: typedUser.google_user_data?.given_name || '',
                          last_name: typedUser.google_user_data?.family_name || '',
                          role: typedUser.role?.role_name || 'Customer',
                          created_at: typedUser.created_at,
                          last_signed_in_at: typedUser.last_signed_in_at,
                          phone: preferences.phone,
                          phone_verified: preferences.phone_verified
                        });
                      }}
                      className="inline-flex items-center px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colours"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* General Error */}
            {errors.general && (
              <div className="mb-6 p-3 bg-red-50 text-red-700 rounded-lg border border-red-200">
                {errors.general}
              </div>
            )}

            <div className="space-y-6">
              {/* Profile Picture Section */}
              <div className="flex items-center space-x-6">
                <div className="relative">
                  {typedUser.google_user_data?.picture ? (
                    <img
                      src={typedUser.google_user_data.picture}
                      alt="Profile"
                      className="h-24 w-24 rounded-full object-cover border-4 border-gray-200"
                    />
                  ) : (
                    <div className="h-24 w-24 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 flex items-center justify-center border-4 border-gray-200">
                      <img 
                        src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscout-logo.png" 
                        alt="TicketScout" 
                        className="w-12 h-12 object-contain opacity-60"
                      />
                    </div>
                  )}
                  <button className="absolute bottom-0 right-0 h-8 w-8 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colours shadow-sm">
                    <Camera className="h-4 w-4" />
                  </button>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {profile.first_name} {profile.last_name}
                  </h3>
                  <p className="text-sm text-gray-600">{profile.email}</p>
                  <p className="text-xs text-gray-500 capitalize">{profile.role}</p>
                </div>
              </div>

              {/* Editable Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  {editing ? (
                    <div>
                      <input
                        type="text"
                        value={profile.first_name || ''}
                        onChange={(e) => updateField('first_name', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                          errors.first_name ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="Enter your first name"
                      />
                      {errors.first_name && (
                        <p className="text-xs text-red-600 mt-1">{errors.first_name}</p>
                      )}
                    </div>
                  ) : (
                    <p className="text-gray-900 py-2">{profile.first_name || 'Not provided'}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  {editing ? (
                    <div>
                      <input
                        type="text"
                        value={profile.last_name || ''}
                        onChange={(e) => updateField('last_name', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                          errors.last_name ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="Enter your last name"
                      />
                      {errors.last_name && (
                        <p className="text-xs text-red-600 mt-1">{errors.last_name}</p>
                      )}
                    </div>
                  ) : (
                    <p className="text-gray-900 py-2">{profile.last_name || 'Not provided'}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <div className="flex items-center text-gray-600 py-2">
                    <Mail className="h-4 w-4 mr-2" />
                    <span>{profile.email}</span>
                    <span className="ml-2 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      Managed by Google
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                  <div className="flex items-center text-gray-600 py-2">
                    <Shield className="h-4 w-4 mr-2" />
                    <span className="capitalize">{profile.role}</span>
                  </div>
                </div>
              </div>

              {/* International Phone Verification Section */}
              <div className="md:col-span-2 pt-4 border-t border-gray-200">
                <PhoneVerification
                  phoneNumber={profile.phone || ''}
                  isVerified={profile.phone_verified || false}
                  onPhoneUpdate={handlePhoneUpdate}
                  onVerificationComplete={handlePhoneVerificationComplete}
                />
              </div>
            </div>
          </div>

          {/* Account Information Card */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <Calendar className="h-6 w-6 mr-3 text-blue-600" />
              Account Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Created</label>
                <p className="text-gray-900">{formatDate(profile.created_at)}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Sign In</label>
                <p className="text-gray-900">{formatDate(profile.last_signed_in_at)}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">User ID</label>
                <p className="text-gray-600 font-mono text-sm">{profile.id}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Authentication</label>
                <div className="flex items-center">
                  <div className="w-6 h-6 mr-2">
                    <svg viewBox="0 0 24 24" className="w-full h-full">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </div>
                  <span className="text-gray-900">Google OAuth</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="glass-blue rounded-2xl p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                to="/dashboard"
                className="flex items-center p-4 glass-white rounded-xl hover:shadow-lg transition-all hover:scale-105"
              >
                <Settings className="h-5 w-5 text-blue-600 mr-3" />
                <div>
                  <h4 className="font-medium text-gray-900">Dashboard</h4>
                  <p className="text-sm text-gray-600">Manage alerts & settings</p>
                </div>
              </Link>

              <button className="flex items-center p-4 glass-white rounded-xl hover:shadow-lg transition-all hover:scale-105">
                <Mail className="h-5 w-5 text-green-600 mr-3" />
                <div className="text-left">
                  <h4 className="font-medium text-gray-900">Contact Support</h4>
                  <p className="text-sm text-gray-600">Get help with your account</p>
                </div>
              </button>

              <button className="flex items-center p-4 glass-white rounded-xl hover:shadow-lg transition-all hover:scale-105">
                <Shield className="h-5 w-5 text-purple-600 mr-3" />
                <div className="text-left">
                  <h4 className="font-medium text-gray-900">Privacy Settings</h4>
                  <p className="text-sm text-gray-600">Manage data preferences</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
