import { Link } from 'react-router';
import { LogIn, ArrowRight, Shield, Zap } from 'lucide-react';

interface LoginButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'minimal';
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  showIcon?: boolean;
  className?: string;
  block?: boolean;
}

export default function LoginButton({ 
  variant = 'primary', 
  size = 'md', 
  text = 'Sign In',
  showIcon = true,
  className = '',
  block = false
}: LoginButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 shadow-lg hover:shadow-xl hover:scale-105',
    secondary: 'bg-white text-emerald-600 border-2 border-emerald-600 hover:bg-emerald-600 hover:text-white shadow-md hover:shadow-lg',
    outline: 'bg-transparent text-emerald-600 border border-emerald-300 hover:bg-emerald-50 hover:border-emerald-400',
    minimal: 'bg-transparent text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50'
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-lg',
    md: 'px-6 py-2.5 text-base rounded-xl',
    lg: 'px-8 py-3.5 text-lg rounded-xl'
  };
  
  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  };

  return (
    <Link
      to="/login"
      className={`
        ${baseClasses}
        ${variants[variant]}
        ${sizes[size]}
        ${block ? 'w-full' : ''}
        ${className}
      `}
    >
      {showIcon && <LogIn className={`${iconSizes[size]} mr-2`} />}
      {text}
      {variant === 'primary' && <ArrowRight className={`${iconSizes[size]} ml-2 group-hover:translate-x-1 transition-transform`} />}
    </Link>
  );
}

export function QuickLoginCard() {
  return (
    <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 rounded-2xl p-6 border border-emerald-200 shadow-lg">
      <div className="text-center">
        <div className="inline-flex items-center bg-emerald-100 px-3 py-1.5 rounded-full mb-4">
          <Shield className="h-4 w-4 text-emerald-600 mr-2" />
          <span className="text-sm font-semibold text-emerald-700">Secure Access</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          Already have an account?
        </h3>
        
        <p className="text-gray-600 mb-6 leading-relaxed">
          Sign in to access your personalised ticket alerts, saved preferences, and match tracking.
        </p>
        
        <div className="space-y-3">
          <LoginButton 
            variant="primary" 
            size="lg" 
            text="Sign In to Your Account"
            block
          />
          
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center">
              <Zap className="h-4 w-4 text-emerald-500 mr-1" />
              <span>Quick access</span>
            </div>
            <span>•</span>
            <div className="flex items-center">
              <Shield className="h-4 w-4 text-emerald-500 mr-1" />
              <span>Secure login</span>
            </div>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-emerald-200">
          <p className="text-xs text-gray-500">
            New to TicketScoutie?{' '}
            <Link 
              to="/register" 
              className="text-emerald-600 hover:text-emerald-700 font-medium hover:underline"
            >
              Create your free account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export function LoginPrompt({ 
  message = "Sign in to unlock premium features",
  showBenefits = true,
  compact = false 
}: { 
  message?: string; 
  showBenefits?: boolean;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Shield className="h-5 w-5 text-yellow-600 mr-2" />
            <span className="text-sm font-medium text-yellow-800">{message}</span>
          </div>
          <LoginButton variant="outline" size="sm" text="Sign In" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-6 text-center">
      <div className="inline-flex items-center bg-emerald-100 px-4 py-2 rounded-full mb-4">
        <LogIn className="h-5 w-5 text-emerald-600 mr-2" />
        <span className="text-sm font-semibold text-emerald-700">Sign In Required</span>
      </div>
      
      <h3 className="text-lg font-bold text-gray-900 mb-2">{message}</h3>
      
      {showBenefits && (
        <div className="space-y-2 mb-6 text-sm text-gray-600">
          <div className="flex items-center justify-center">
            <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></div>
            <span>Personalised ticket alerts</span>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-2 h-2 bg-teal-500 rounded-full mr-2"></div>
            <span>Price tracking and notifications</span>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
            <span>Saved preferences and history</span>
          </div>
        </div>
      )}
      
      <div className="space-y-3">
        <LoginButton variant="primary" size="lg" text="Sign In Now" block />
        
        <p className="text-xs text-gray-500">
          Don't have an account?{' '}
          <Link 
            to="/register" 
            className="text-emerald-600 hover:text-emerald-700 font-medium hover:underline"
          >
            Sign up for free
          </Link>
        </p>
      </div>
    </div>
  );
}
