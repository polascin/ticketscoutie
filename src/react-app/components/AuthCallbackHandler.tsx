import { useEffect } from 'react';
import { useAuth } from '@getmocha/users-service/react';

interface AuthCallbackHandlerProps {
  onComplete: () => void;
}

export default function AuthCallbackHandler({ onComplete }: AuthCallbackHandlerProps) {
  const { user } = useAuth();

  useEffect(() => {
    const handleAuthCallback = async () => {
      // Check if we have a pending role from registration
      const pendingRole = localStorage.getItem('pending_user_role');
      
      if (pendingRole && user?.id) {
        try {
          // Send the requested role to the backend
          await fetch('/api/users/me', {
            headers: {
              'x-requested-role': pendingRole
            }
          });
          
          // Clear the pending role
          localStorage.removeItem('pending_user_role');
        } catch (error) {
          console.error('Failed to set user role:', error);
        }
      }
      
      onComplete();
    };

    if (user) {
      handleAuthCallback();
    }
  }, [user, onComplete]);

  return null;
}
