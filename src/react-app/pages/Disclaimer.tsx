import { Link } from 'react-router';
import { ArrowLeft, AlertTriangle, Shield, ExternalLink, Info } from 'lucide-react';

export default function Disclaimer() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-red-50">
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
              <div className="bg-gradient-to-r from-orange-100 to-red-100 p-3 rounded-xl mr-4">
                <AlertTriangle className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  Disclaimer
                </h1>
                <p className="text-grey-600 text-sm">Last updated: 29 September 2025</p>
              </div>
            </div>
          </div>
          
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-start">
            <AlertTriangle className="h-5 w-5 text-orange-600 mr-3 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-orange-800">
              <p className="font-semibold mb-1">Important Legal Notice</p>
              <p>This disclaimer limits our liability and explains the risks associated with using TicketScout's services. Please read carefully.</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-orange-100 p-2 rounded-lg mr-3">1</span>
              General Disclaimer
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              The information and services provided by TicketScoutie ("we," "us," "our") are offered on an "as is" and "as available" basis. 
              While we strive to provide accurate and up-to-date information about football ticket availability and pricing, we make no 
              warranties or representations about the completeness, accuracy, reliability, suitability, or availability of our service.
            </p>
            
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <h4 className="font-semibold text-red-800 mb-2 flex items-center">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Use at Your Own Risk
              </h4>
              <p className="text-red-700 text-sm">
                Your use of TicketScoutie and reliance on any information provided is solely at your own risk. 
                We disclaim all liability for any loss or damage arising from your use of our service.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-orange-100 p-2 rounded-lg mr-3">2</span>
              Third-Party Platform Disclaimer
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              TicketScoutie operates as an intermediary service that monitors and interacts with various third-party ticket platforms. 
              We are not affiliated with, endorsed by, or responsible for these platforms.
            </p>
            
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Platform Independence
                </h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• We are not agents or representatives of ticket platforms</li>
                  <li>• Platform terms of service apply to all ticket purchases</li>
                  <li>• Platform policies may restrict automated access</li>
                  <li>• We cannot guarantee platform availability or functionality</li>
                </ul>
              </div>
              
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                <h4 className="font-semibold text-orange-800 mb-2 flex items-center">
                  <Shield className="h-4 w-4 mr-2" />
                  Platform Risk Warning
                </h4>
                <p className="text-orange-700 text-sm">
                  Using our automated services may result in account restrictions, suspensions, or bans on third-party platforms. 
                  Each platform has its own terms of service that you must comply with independently.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-orange-100 p-2 rounded-lg mr-3">3</span>
              Automated Services Disclaimer
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              Our Pro and Premium plans include automated registration and purchasing services. These services carry inherent risks 
              and limitations that you acknowledge and accept.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <h4 className="font-semibold text-red-800 mb-2">No Purchase Guarantee</h4>
                <ul className="text-red-700 text-sm space-y-1">
                  <li>• Successful ticket purchases are not guaranteed</li>
                  <li>• Platform availability may prevent purchases</li>
                  <li>• Technical issues may cause failures</li>
                  <li>• Popular events may sell out instantly</li>
                </ul>
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <h4 className="font-semibold text-yellow-800 mb-2">Financial Responsibility</h4>
                <ul className="text-yellow-700 text-sm space-y-1">
                  <li>• You are responsible for all charges incurred</li>
                  <li>• Refunds must be sought from ticket platforms</li>
                  <li>• Payment failures may occur despite setup</li>
                  <li>• Transaction fees may apply</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-orange-100 p-2 rounded-lg mr-3">4</span>
              Data Accuracy Disclaimer
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              While we make every effort to provide accurate information, we cannot guarantee the accuracy, completeness, 
              or timeliness of data displayed on our platform.
            </p>
            
            <div className="space-y-4">
              <div className="border border-grey-200 rounded-xl p-4">
                <h4 className="font-semibold text-grey-800 mb-2">Information Sources</h4>
                <ul className="text-grey-700 text-sm space-y-1">
                  <li>• Match information is sourced from public APIs and websites</li>
                  <li>• Pricing data is collected from various ticket platforms</li>
                  <li>• Availability status may change without notice</li>
                  <li>• Team and venue information may be outdated</li>
                </ul>
              </div>
              
              <div className="border border-grey-200 rounded-xl p-4">
                <h4 className="font-semibold text-grey-800 mb-2">Data Limitations</h4>
                <ul className="text-grey-700 text-sm space-y-1">
                  <li>• Real-time accuracy cannot be guaranteed</li>
                  <li>• System delays may affect data freshness</li>
                  <li>• Platform API changes may impact data quality</li>
                  <li>• Manual verification is recommended for important purchases</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-orange-100 p-2 rounded-lg mr-3">5</span>
              Technical Service Disclaimer
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              Our technical services, including monitoring, alerts, and automation, are provided without warranties 
              of any kind, either express or implied.
            </p>
            
            <div className="bg-grey-50 border border-grey-200 rounded-xl p-4">
              <h4 className="font-semibold text-grey-800 mb-2">Service Availability</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-grey-700">
                <ul className="space-y-1">
                  <li>• Services may be interrupted or unavailable</li>
                  <li>• Maintenance windows may affect functionality</li>
                  <li>• Third-party dependencies may cause outages</li>
                  <li>• Performance may vary based on demand</li>
                </ul>
                <ul className="space-y-1">
                  <li>• Alert delivery is not guaranteed</li>
                  <li>• Notification delays may occur</li>
                  <li>• System errors may affect accuracy</li>
                  <li>• Compatibility issues may arise</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-orange-100 p-2 rounded-lg mr-3">6</span>
              Limitation of Liability
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              To the fullest extent permitted by law, TicketScout and its directors, employees, partners, and affiliates 
              shall not be liable for any damages of any kind arising from your use of our service.
            </p>
            
            <div className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <h4 className="font-semibold text-red-800 mb-2">Excluded Damages</h4>
                <ul className="text-red-700 text-sm space-y-1">
                  <li>• Direct, indirect, incidental, or consequential damages</li>
                  <li>• Loss of profits, revenue, or business opportunities</li>
                  <li>• Loss of data or information</li>
                  <li>• Costs of procurement of substitute services</li>
                  <li>• Personal injury or property damage</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Maximum Liability</h4>
                <p className="text-blue-700 text-sm">
                  In no event shall our total liability exceed the amount you paid for our service in the 
                  twelve (12) months preceding the event giving rise to the claim, or £100, whichever is greater.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-orange-100 p-2 rounded-lg mr-3">7</span>
              External Links and Content
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              Our service may contain links to external websites and third-party content. We are not responsible 
              for the content, accuracy, or availability of external sites.
            </p>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <h4 className="font-semibold text-yellow-800 mb-2 flex items-center">
                <ExternalLink className="h-4 w-4 mr-2" />
                Third-Party Content
              </h4>
              <ul className="text-yellow-700 text-sm space-y-1">
                <li>• External links are provided for convenience only</li>
                <li>• We do not endorse linked websites or their content</li>
                <li>• Third-party terms and privacy policies apply</li>
                <li>• External site availability is not guaranteed</li>
                <li>• Use external links at your own risk</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-orange-100 p-2 rounded-lg mr-3">8</span>
              Indemnification
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              You agree to indemnify and hold harmless TicketScout, its officers, directors, employees, and agents 
              from any claims, damages, or expenses arising from your use of our service or violation of these terms.
            </p>
            
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
              <h4 className="font-semibold text-purple-800 mb-2">Your Responsibilities</h4>
              <ul className="text-purple-700 text-sm space-y-1">
                <li>• Comply with all applicable laws and regulations</li>
                <li>• Respect third-party platform terms of service</li>
                <li>• Use our service in accordance with our Terms</li>
                <li>• Provide accurate information and credentials</li>
                <li>• Report any issues or unauthorised access promptly</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-orange-100 p-2 rounded-lg mr-3">9</span>
              Changes to This Disclaimer
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We reserve the right to modify this disclaimer at any time. Changes will be effective immediately 
              upon posting on our website.
            </p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                <Info className="h-4 w-4 mr-2" />
                Notification of Changes
              </h4>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• Material changes will be notified via email</li>
                <li>• Continued use constitutes acceptance of changes</li>
                <li>• Regular review of this disclaimer is recommended</li>
                <li>• Contact us if you have questions about changes</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-orange-100 p-2 rounded-lg mr-3">10</span>
              Contact Information
            </h2>
            <div className="bg-grey-50 rounded-xl p-6">
              <h4 className="font-semibold text-grey-800 mb-4">Legal Enquiries</h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-medium text-grey-800 mb-2">General Legal Matters</h5>
                  <div className="space-y-1 text-grey-700 text-sm">
                    <p><strong>Email:</strong> legal@ticketscoutie.com</p>
                    <p><strong>Phone:</strong> +44 20 7123 4567</p>
                  </div>
                </div>
                
                <div>
                  <h5 className="font-medium text-grey-800 mb-2">Claims and Disputes</h5>
                  <div className="space-y-1 text-grey-700 text-sm">
                    <p><strong>Email:</strong> claims@ticketscoutie.com</p>
                    <p><strong>Subject:</strong> "Disclaimer Enquiry"</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-grey-200">
                <p className="text-grey-600 text-sm">
                  <strong>Address:</strong> TicketScout Ltd, 123 Football Lane, London, England, SW1A 1AA
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Navigation */}
        <div className="mt-8 text-center">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/terms" className="text-orange-600 hover:text-orange-700 hover:underline">Terms of Service</Link>
            <Link to="/privacy" className="text-orange-600 hover:text-orange-700 hover:underline">Privacy Policy</Link>
            <Link to="/gdpr" className="text-orange-600 hover:text-orange-700 hover:underline">GDPR Compliance</Link>
            <Link to="/data-processing" className="text-orange-600 hover:text-orange-700 hover:underline">Data Processing Agreement</Link>
            <Link to="/cookies" className="text-orange-600 hover:text-orange-700 hover:underline">Cookie Policy</Link>
            <Link to="/acceptable-use" className="text-orange-600 hover:text-orange-700 hover:underline">Acceptable Use Policy</Link>
            <Link to="/legal-notices" className="text-orange-600 hover:text-orange-700 hover:underline">Legal Notices</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
