import { Link } from 'react-router';
import { ArrowLeft, Cookie, Settings, Shield, Eye, BarChart3 } from 'lucide-react';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-orange-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 mb-8">
          <div className="flex items-center mb-6">
            <Link 
              to="/" 
              className="text-grey-600 hover:text-grey-900 transition-colours mr-4 hover:scale-110"
            >
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-amber-100 to-orange-100 p-3 rounded-xl mr-4">
                <Cookie className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  Cookie Policy
                </h1>
                <p className="text-grey-600 text-sm">Last updated: 29 September 2025</p>
              </div>
            </div>
          </div>
          
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start">
            <Cookie className="h-5 w-5 text-amber-600 mr-3 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-800">
              <p className="font-semibold mb-1">Cookie Notice</p>
              <p>We use cookies and similar technologies to enhance your experience and provide our services. Learn about how we use them and how to manage your preferences.</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 prose prose-lg max-w-none">
          <div className="mb-8 p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
            <h2 className="text-lg font-semibold text-emerald-800 dark:text-emerald-200 mb-2">Manage Your Cookie Preferences</h2>
            <p className="text-emerald-700 dark:text-emerald-300 mb-4">You can update your cookie preferences at any time using our consent manager.</p>
            <button 
              onClick={() => {
                // Trigger ConsentManager preference center
                if (typeof window !== 'undefined' && (window as any).__cmp) {
                  (window as any).__cmp('displayConsentUi');
                }
              }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Update Cookie Preferences
            </button>
          </div>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-amber-100 p-2 rounded-lg mr-3">1</span>
              What Are Cookies?
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              Cookies are small text files that are stored on your device when you visit our website. They help us provide you with 
              a better experience by remembering your preferences, keeping you signed in, and understanding how you use our service.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
                <Cookie className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-semibold text-blue-800 mb-1">Session Cookies</h4>
                <p className="text-blue-700 text-sm">Temporary cookies that expire when you close your browser</p>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                <Settings className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                <h4 className="font-semibold text-emerald-800 mb-1">Persistent Cookies</h4>
                <p className="text-emerald-700 text-sm">Cookies that remain on your device for a specified period</p>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center">
                <Shield className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <h4 className="font-semibold text-purple-800 mb-1">Third-Party Cookies</h4>
                <p className="text-purple-700 text-sm">Cookies set by external services we use</p>
              </div>
            </div>

            <div className="bg-grey-50 border border-grey-200 rounded-xl p-4">
              <h4 className="font-semibold text-grey-800 mb-2">Similar Technologies</h4>
              <p className="text-grey-700 text-sm">
                We also use similar technologies such as web beacons, pixels, local storage, and device fingerprinting 
                to collect information about your use of our services. This policy covers all such technologies.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-amber-100 p-2 rounded-lg mr-3">2</span>
              Types of Cookies We Use
            </h2>
            
            <div className="space-y-6">
              <div className="border border-grey-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-grey-800 mb-3 flex items-center">
                  <Shield className="h-5 w-5 text-green-600 mr-2" />
                  Essential Cookies (Always Active)
                </h3>
                <p className="text-grey-700 text-sm mb-3">
                  These cookies are necessary for our website to function properly and cannot be disabled. 
                  They are usually set in response to your actions like signing in or filling in forms.
                </p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <h4 className="font-semibold text-green-800 mb-2">Examples:</h4>
                  <ul className="text-green-700 text-sm space-y-1">
                    <li>• Authentication and session management</li>
                    <li>• Security and fraud prevention</li>
                    <li>• Load balancing and performance</li>
                    <li>• Remember your cookie preferences</li>
                    <li>• Form data preservation during errors</li>
                  </ul>
                </div>
              </div>

              <div className="border border-grey-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-grey-800 mb-3 flex items-center">
                  <Settings className="h-5 w-5 text-blue-600 mr-2" />
                  Functional Cookies
                </h3>
                <p className="text-grey-700 text-sm mb-3">
                  These cookies enhance your experience by remembering your preferences and personalising your interactions with our service.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <h4 className="font-semibold text-blue-800 mb-2">Examples:</h4>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Language and region preferences</li>
                    <li>• Theme and display settings</li>
                    <li>• Personalised content recommendations</li>
                    <li>• Alert and notification preferences</li>
                    <li>• Favourite teams and leagues</li>
                  </ul>
                </div>
                <div className="mt-3 flex items-center">
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full mr-2">Optional</span>
                  <span className="text-blue-700 text-sm">You can disable these in your cookie preferences</span>
                </div>
              </div>

              <div className="border border-grey-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-grey-800 mb-3 flex items-center">
                  <BarChart3 className="h-5 w-5 text-purple-600 mr-2" />
                  Analytics Cookies
                </h3>
                <p className="text-grey-700 text-sm mb-3">
                  These cookies help us understand how visitors interact with our website, allowing us to improve our service and user experience.
                </p>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                  <h4 className="font-semibold text-purple-800 mb-2">Examples:</h4>
                  <ul className="text-purple-700 text-sm space-y-1">
                    <li>• Page views and navigation patterns</li>
                    <li>• Time spent on different pages</li>
                    <li>• Error tracking and performance monitoring</li>
                    <li>• Feature usage statistics</li>
                    <li>• Device and browser information</li>
                  </ul>
                </div>
                <div className="mt-3 flex items-center">
                  <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2.5 py-0.5 rounded-full mr-2">Optional</span>
                  <span className="text-purple-700 text-sm">Data is anonymised and aggregated</span>
                </div>
              </div>

              <div className="border border-grey-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-grey-800 mb-3 flex items-center">
                  <Eye className="h-5 w-5 text-orange-600 mr-2" />
                  Marketing Cookies
                </h3>
                <p className="text-grey-700 text-sm mb-3">
                  These cookies track your activity to deliver relevant advertisements and measure the effectiveness of our marketing campaigns.
                </p>
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                  <h4 className="font-semibold text-orange-800 mb-2">Examples:</h4>
                  <ul className="text-orange-700 text-sm space-y-1">
                    <li>• Social media integration and sharing</li>
                    <li>• Targeted advertising and retargeting</li>
                    <li>• Campaign effectiveness measurement</li>
                    <li>• Cross-platform user identification</li>
                    <li>• Interest-based content delivery</li>
                  </ul>
                </div>
                <div className="mt-3 flex items-center">
                  <span className="bg-orange-100 text-orange-800 text-xs font-semibold px-2.5 py-0.5 rounded-full mr-2">Optional</span>
                  <span className="text-orange-700 text-sm">Requires your explicit consent</span>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-amber-100 p-2 rounded-lg mr-3">3</span>
              Managing Your Cookie Preferences
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              You have control over which cookies you accept. Here are the ways you can manage your cookie preferences:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  TicketScout Cookie Centre
                </h4>
                <p className="text-blue-700 text-sm mb-3">
                  Use our built-in cookie preference centre to control which types of cookies you accept.
                </p>
                <div className="space-y-2">
                  <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    Manage Cookie Preferences
                  </button>
                  <p className="text-blue-600 text-xs text-center">Available in account settings</p>
                </div>
              </div>
              
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
                <h4 className="font-semibold text-orange-800 mb-3 flex items-center">
                  <Cookie className="h-5 w-5 mr-2" />
                  Browser Settings
                </h4>
                <p className="text-orange-700 text-sm mb-3">
                  Configure cookie settings directly in your browser to block or delete cookies.
                </p>
                <div className="space-y-1 text-orange-600 text-xs">
                  <p>• Chrome: Settings → Privacy → Cookies</p>
                  <p>• Firefox: Options → Privacy → Cookies</p>
                  <p>• Safari: Preferences → Privacy</p>
                  <p>• Edge: Settings → Privacy → Cookies</p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <h4 className="font-semibold text-amber-800 mb-2">⚠️ Important Notice</h4>
              <p className="text-amber-700 text-sm">
                Disabling certain cookies may affect the functionality of our service. Essential cookies cannot be disabled 
                as they are necessary for basic website functionality and security.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-amber-100 p-2 rounded-lg mr-3">4</span>
              Contact Us About Cookies
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              If you have questions about our use of cookies or this policy, please contact us:
            </p>
            <div className="bg-grey-50 rounded-xl p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-grey-800 mb-3">Cookie Enquiries</h4>
                  <div className="space-y-1 text-grey-700 text-sm">
                    <p><strong>Email:</strong> cookies@ticketscout.com</p>
                    <p><strong>Phone:</strong> +44 20 7123 4567</p>
                    <p><strong>Subject Line:</strong> "Cookie Policy Enquiry"</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-grey-800 mb-3">Data Protection Officer</h4>
                  <div className="space-y-1 text-grey-700 text-sm">
                    <p><strong>Email:</strong> dpo@ticketscout.com</p>
                    <p><strong>Address:</strong> TicketScout Ltd<br />
                    123 Football Lane<br />
                    London, England<br />
                    SW1A 1AA</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Navigation */}
        <div className="mt-8 text-center">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/terms" className="text-amber-600 hover:text-amber-700 hover:underline">Terms of Service</Link>
            <Link to="/privacy" className="text-amber-600 hover:text-amber-700 hover:underline">Privacy Policy</Link>
            <Link to="/disclaimer" className="text-amber-600 hover:text-amber-700 hover:underline">Disclaimer</Link>
            <Link to="/gdpr" className="text-amber-600 hover:text-amber-700 hover:underline">GDPR Compliance</Link>
            <Link to="/data-processing" className="text-amber-600 hover:text-amber-700 hover:underline">Data Processing Agreement</Link>
            <Link to="/acceptable-use" className="text-amber-600 hover:text-amber-700 hover:underline">Acceptable Use Policy</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
