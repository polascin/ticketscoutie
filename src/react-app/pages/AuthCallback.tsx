import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { Loader2, CheckCircle } from 'lucide-react';

export default function AuthCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get('code');
      const error = searchParams.get('error');

      if (error) {
        console.error('OAuth error:', error);
        navigate('/?error=auth_failed');
        return;
      }

      if (!code) {
        console.error('No authorization code received');
        navigate('/?error=no_code');
        return;
      }

      try {
        const response = await fetch('/api/sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code }),
        });

        if (response.ok) {
          // Check for pending role assignment from registration flow
          const pendingRole = localStorage.getItem('pendingRole');
          const pendingAgentCode = localStorage.getItem('pendingAgentCode');
          
          if (pendingRole) {
            // Send role assignment request with the session
            try {
              const roleResponse = await fetch('/api/users/me', {
                headers: {
                  'X-Requested-Role': pendingRole,
                  'X-Agent-Code': pendingAgentCode || ''
                }
              });
              
              if (roleResponse.ok) {
                console.log('Role assigned successfully');
              }
            } catch (roleError) {
              console.error('Role assignment error:', roleError);
            }
            
            // Clear stored role data
            localStorage.removeItem('pendingRole');
            localStorage.removeItem('pendingAgentCode');
          }
          
          // Successful authentication - redirect to dashboard
          navigate('/dashboard');
        } else {
          console.error('Session creation failed');
          navigate('/?error=session_failed');
        }
      } catch (error) {
        console.error('Callback handling error:', error);
        navigate('/?error=network');
      }
    };

    handleCallback();
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="mb-6">
          <div className="flex justify-center mb-4">
            <img 
              src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscout-logo.png" 
              alt="TicketScout" 
              className="w-16 h-16 object-contain opacity-80"
            />
          </div>
          <Loader2 className="h-12 w-12 animate-spin text-emerald-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-grey-900 mb-2">Completing Sign In</h2>
          <p className="text-grey-600">
            Please wait while we complete your authentication...
          </p>
        </div>

        <div className="space-y-2 text-sm text-grey-500">
          <div className="flex items-center justify-center space-x-2">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <span>Verifying your Google account</span>
          </div>
          
          <div className="flex items-center justify-center space-x-2">
            <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
            <span>Creating secure session</span>
          </div>
        </div>

        <div className="mt-6 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs text-blue-700">
            If this page doesn't redirect automatically, please check that JavaScript is enabled in your browser.
          </p>
        </div>
      </div>
    </div>
  );
}
