import React, { useEffect, useCallback, useRef, useState } from 'react';
import { ArrowUp, Volume2, VolumeX, Eye, EyeOff } from 'lucide-react';

// Accessibility utilities and enhancements
export interface AccessibilityOptions {
  enableKeyboardNavigation?: boolean;
  enableScreenReaderSupport?: boolean;
  enableHighContrast?: boolean;
  enableFocusIndicators?: boolean;
  enableSkipLinks?: boolean;
}

// Keyboard navigation hook
export function useKeyboardNavigation() {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Tab navigation enhancement
      if (event.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
      }
      
      // Escape key to close modals/dropdowns
      if (event.key === 'Escape') {
        const openModals = document.querySelectorAll('[role="dialog"][aria-hidden="false"]');
        const openDropdowns = document.querySelectorAll('[aria-expanded="true"]');
        
        openModals.forEach(modal => {
          const closeButton = modal.querySelector('[aria-label*="close"]') as HTMLElement;
          closeButton?.click();
        });
        
        openDropdowns.forEach(dropdown => {
          (dropdown as HTMLElement).click();
        });
      }
      
      // Arrow key navigation for lists and menus
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
        const focusedElement = document.activeElement;
        if (focusedElement?.getAttribute('role') === 'menuitem' || 
            focusedElement?.getAttribute('role') === 'option') {
          event.preventDefault();
          navigateWithArrowKeys(event.key, focusedElement);
        }
      }
    };

    const handleMouseDown = () => {
      document.body.classList.remove('keyboard-navigation');
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);
}

// Arrow key navigation helper
function navigateWithArrowKeys(key: string, currentElement: Element) {
  const container = currentElement.closest('[role="menu"], [role="listbox"], [role="grid"]');
  if (!container) return;

  const items = Array.from(container.querySelectorAll('[role="menuitem"], [role="option"], [role="gridcell"]'));
  const currentIndex = items.indexOf(currentElement);
  
  let nextIndex = currentIndex;
  
  switch (key) {
    case 'ArrowUp':
      nextIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
      break;
    case 'ArrowDown':
      nextIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
      break;
    case 'ArrowLeft':
    case 'ArrowRight':
      // For horizontal navigation
      const isHorizontal = container.getAttribute('aria-orientation') === 'horizontal';
      if (isHorizontal) {
        nextIndex = key === 'ArrowRight' 
          ? (currentIndex < items.length - 1 ? currentIndex + 1 : 0)
          : (currentIndex > 0 ? currentIndex - 1 : items.length - 1);
      }
      break;
  }
  
  if (nextIndex !== currentIndex) {
    (items[nextIndex] as HTMLElement)?.focus();
  }
}

// Screen reader announcements
export function announceToScreenReader(message: string, priority: 'polite' | 'assertive' = 'polite') {
  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', priority);
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'sr-only';
  announcement.textContent = message;
  
  document.body.appendChild(announcement);
  
  // Remove after announcement
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
}

// Focus management utilities
export function useFocusManagement() {
  const focusStackRef = useRef<HTMLElement[]>([]);
  
  const pushFocus = useCallback((element: HTMLElement) => {
    if (document.activeElement) {
      focusStackRef.current.push(document.activeElement as HTMLElement);
    }
    element.focus();
  }, []);
  
  const popFocus = useCallback(() => {
    const previousElement = focusStackRef.current.pop();
    if (previousElement) {
      previousElement.focus();
    }
  }, []);
  
  const trapFocus = useCallback((container: HTMLElement) => {
    const focusableElements = container.querySelectorAll(
      'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
    );
    
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;
    
    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };
    
    container.addEventListener('keydown', handleTabKey);
    firstElement?.focus();
    
    return () => {
      container.removeEventListener('keydown', handleTabKey);
    };
  }, []);
  
  return { pushFocus, popFocus, trapFocus };
}

// Skip links component
export function SkipLinks() {
  return (
    <div className="skip-links">
      <a 
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-emerald-600 text-white px-4 py-2 rounded-lg z-50 focus:z-50"
      >
        Skip to main content
      </a>
      <a 
        href="#navigation"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-32 bg-emerald-600 text-white px-4 py-2 rounded-lg z-50 focus:z-50"
      >
        Skip to navigation
      </a>
    </div>
  );
}

// Accessibility toolbar component
export function AccessibilityToolbar() {
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState(100);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isScreenReaderMode, setIsScreenReaderMode] = useState(false);
  
  useEffect(() => {
    // Load saved preferences
    const savedPrefs = localStorage.getItem('accessibility-preferences');
    if (savedPrefs) {
      const prefs = JSON.parse(savedPrefs);
      setIsHighContrast(prefs.highContrast || false);
      setFontSize(prefs.fontSize || 100);
      setIsReducedMotion(prefs.reducedMotion || false);
      setIsScreenReaderMode(prefs.screenReaderMode || false);
    }
  }, []);
  
  useEffect(() => {
    // Apply accessibility preferences
    document.documentElement.classList.toggle('high-contrast', isHighContrast);
    document.documentElement.classList.toggle('reduced-motion', isReducedMotion);
    document.documentElement.classList.toggle('screen-reader-mode', isScreenReaderMode);
    document.documentElement.style.fontSize = `${fontSize}%`;
    
    // Save preferences
    localStorage.setItem('accessibility-preferences', JSON.stringify({
      highContrast: isHighContrast,
      fontSize,
      reducedMotion: isReducedMotion,
      screenReaderMode: isScreenReaderMode
    }));
    
    // Announce changes
    if (isHighContrast) {
      announceToScreenReader('High contrast mode enabled');
    }
    if (isReducedMotion) {
      announceToScreenReader('Reduced motion enabled');
    }
  }, [isHighContrast, fontSize, isReducedMotion, isScreenReaderMode]);
  
  return (
    <div 
      className="accessibility-toolbar fixed bottom-4 right-4 bg-white shadow-xl rounded-xl p-4 border border-gray-200 z-50"
      role="toolbar"
      aria-label="Accessibility controls"
    >
      <h3 className="text-sm font-semibold mb-3">Accessibility Options</h3>
      
      <div className="space-y-3">
        {/* High Contrast Toggle */}
        <button
          onClick={() => setIsHighContrast(!isHighContrast)}
          className={`flex items-center w-full p-2 rounded-lg text-sm ${
            isHighContrast ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'
          }`}
          aria-pressed={isHighContrast}
          aria-label="Toggle high contrast mode"
        >
          {isHighContrast ? <Eye className="h-4 w-4 mr-2" /> : <EyeOff className="h-4 w-4 mr-2" />}
          High Contrast
        </button>
        
        {/* Font Size Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setFontSize(Math.max(75, fontSize - 25))}
            className="p-1 bg-gray-100 rounded text-xs"
            aria-label="Decrease font size"
          >
            A-
          </button>
          <span className="text-xs px-2">{fontSize}%</span>
          <button
            onClick={() => setFontSize(Math.min(150, fontSize + 25))}
            className="p-1 bg-gray-100 rounded text-xs"
            aria-label="Increase font size"
          >
            A+
          </button>
        </div>
        
        {/* Reduced Motion Toggle */}
        <button
          onClick={() => setIsReducedMotion(!isReducedMotion)}
          className={`flex items-center w-full p-2 rounded-lg text-sm ${
            isReducedMotion ? 'bg-blue-100 text-blue-900' : 'bg-gray-100 text-gray-900'
          }`}
          aria-pressed={isReducedMotion}
          aria-label="Toggle reduced motion"
        >
          Reduce Motion
        </button>
        
        {/* Screen Reader Mode */}
        <button
          onClick={() => setIsScreenReaderMode(!isScreenReaderMode)}
          className={`flex items-center w-full p-2 rounded-lg text-sm ${
            isScreenReaderMode ? 'bg-emerald-100 text-emerald-900' : 'bg-gray-100 text-gray-900'
          }`}
          aria-pressed={isScreenReaderMode}
          aria-label="Toggle screen reader optimizations"
        >
          {isScreenReaderMode ? <Volume2 className="h-4 w-4 mr-2" /> : <VolumeX className="h-4 w-4 mr-2" />}
          Screen Reader
        </button>
      </div>
    </div>
  );
}

// Back to top button with accessibility
export function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 300);
    };
    
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    announceToScreenReader('Scrolled to top of page');
  };
  
  if (!isVisible) return null;
  
  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-4 left-4 bg-emerald-600 text-white p-3 rounded-full shadow-lg hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 z-50"
      aria-label="Scroll to top of page"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

// Accessible form field component
export function AccessibleField({ 
  label, 
  error, 
  required = false, 
  children, 
  helpText,
  ...props 
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactElement;
  helpText?: string;
}) {
  const fieldId = `field-${Math.random().toString(36).substr(2, 9)}`;
  const errorId = error ? `${fieldId}-error` : undefined;
  const helpId = helpText ? `${fieldId}-help` : undefined;
  
  const describedBy = [errorId, helpId].filter(Boolean).join(' ') || undefined;
  
  return (
    <div className="space-y-2">
      <label 
        htmlFor={fieldId}
        className="block text-sm font-medium text-gray-900"
      >
        {label}
        {required && <span className="text-red-500 ml-1" aria-label="required">*</span>}
      </label>
      
      {React.cloneElement(children as React.ReactElement<any>, {
        id: fieldId,
        'aria-describedby': describedBy,
        'aria-invalid': !!error,
        required,
        ...props
      })}
      
      {helpText && (
        <p id={helpId} className="text-sm text-gray-600">
          {helpText}
        </p>
      )}
      
      {error && (
        <p id={errorId} className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

// Hook to enhance accessibility
export function useAccessibility(options: AccessibilityOptions = {}) {
  const {
    enableKeyboardNavigation = true,
    enableFocusIndicators = true
  } = options;
  
  useEffect(() => {
    if (enableKeyboardNavigation) {
      useKeyboardNavigation();
    }
    
    if (enableFocusIndicators) {
      document.body.classList.add('focus-indicators-enabled');
    }
    
    return () => {
      document.body.classList.remove('focus-indicators-enabled');
    };
  }, [enableKeyboardNavigation, enableFocusIndicators]);
  
  return {
    announceToScreenReader,
    useFocusManagement
  };
}



export default {
  useKeyboardNavigation,
  announceToScreenReader,
  useFocusManagement,
  SkipLinks,
  AccessibilityToolbar,
  BackToTopButton,
  AccessibleField,
  useAccessibility
};
