import { Link } from 'react-router';
import { ArrowLeft, Shield, Eye, Database, Lock } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50">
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
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-3 rounded-xl mr-4">
                <Shield className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Privacy Policy
                </h1>
                <p className="text-grey-600 text-sm">Last updated: 29 September 2025</p>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start">
            <Eye className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-semibold mb-1">Your Privacy Matters</p>
              <p>We are committed to protecting your personal information and being transparent about how we collect, use, and share your data.</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-purple-100 p-2 rounded-lg mr-3">1</span>
              Information We Collect
            </h2>
            
            <h3 className="text-lg font-semibold text-grey-800 mb-3">Personal Information</h3>
            <p className="text-grey-700 leading-relaxed mb-4">
              We collect the following types of personal information:
            </p>
            <ul className="list-disc pl-6 text-grey-700 space-y-2 mb-6">
              <li><strong>Account Information:</strong> Name, email address, password, phone number</li>
              <li><strong>Profile Data:</strong> Team preferences, favourite leagues, notification settings</li>
              <li><strong>Payment Information:</strong> Billing address, payment method details (processed securely by third parties)</li>
              <li><strong>Automated Purchase Data:</strong> Ticket platform credentials, purchase preferences, budget limits</li>
              <li><strong>Communication Data:</strong> Messages sent to customer support, feedback, and survey responses</li>
            </ul>

            <h3 className="text-lg font-semibold text-grey-800 mb-3">Technical Information</h3>
            <ul className="list-disc pl-6 text-grey-700 space-y-2">
              <li><strong>Usage Data:</strong> Pages visited, features used, time spent on platform</li>
              <li><strong>Device Information:</strong> Browser type, operating system, IP address, device identifiers</li>
              <li><strong>Performance Data:</strong> Error logs, performance metrics, crash reports</li>
              <li><strong>Location Data:</strong> General location based on IP address (not precise geolocation)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-purple-100 p-2 rounded-lg mr-3">2</span>
              How We Use Your Information
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We use your personal information for the following purposes:
            </p>
            
            <h3 className="text-lg font-semibold text-grey-800 mb-3">Service Provision</h3>
            <ul className="list-disc pl-6 text-grey-700 space-y-2 mb-4">
              <li>Monitor ticket availability and send alerts</li>
              <li>Execute automated registrations and purchases</li>
              <li>Process payments and manage subscriptions</li>
              <li>Provide customer support and respond to enquiries</li>
            </ul>

            <h3 className="text-lg font-semibold text-grey-800 mb-3">Service Improvement</h3>
            <ul className="list-disc pl-6 text-grey-700 space-y-2 mb-4">
              <li>Analyse usage patterns to improve our platform</li>
              <li>Develop new features and services</li>
              <li>Conduct research and analytics</li>
              <li>Personalise your experience and recommendations</li>
            </ul>

            <h3 className="text-lg font-semibold text-grey-800 mb-3">Legal and Security</h3>
            <ul className="list-disc pl-6 text-grey-700 space-y-2">
              <li>Comply with legal obligations and regulatory requirements</li>
              <li>Detect and prevent fraud, abuse, and security threats</li>
              <li>Enforce our Terms of Service and protect our rights</li>
              <li>Respond to legal requests and law enforcement</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-purple-100 p-2 rounded-lg mr-3">3</span>
              Information Sharing and Disclosure
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We do not sell your personal information. We may share your information in the following circumstances:
            </p>
            
            <h3 className="text-lg font-semibold text-grey-800 mb-3">Service Providers</h3>
            <ul className="list-disc pl-6 text-grey-700 space-y-2 mb-4">
              <li>Payment processors for subscription and transaction processing</li>
              <li>Cloud hosting providers for data storage and computing</li>
              <li>Email and SMS providers for notifications</li>
              <li>Analytics providers for platform performance monitoring</li>
            </ul>

            <h3 className="text-lg font-semibold text-grey-800 mb-3">Legal Requirements</h3>
            <ul className="list-disc pl-6 text-grey-700 space-y-2 mb-4">
              <li>When required by law, court order, or government request</li>
              <li>To protect our legal rights and interests</li>
              <li>To investigate potential violations of our Terms</li>
              <li>To protect the safety and security of our users</li>
            </ul>

            <h3 className="text-lg font-semibold text-grey-800 mb-3">Business Transfers</h3>
            <p className="text-grey-700 leading-relaxed">
              In the event of a merger, acquisition, or sale of assets, your information may be transferred 
              to the acquiring entity, subject to the same privacy protections.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-purple-100 p-2 rounded-lg mr-3">4</span>
              Data Security and Protection
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We implement comprehensive security measures to protect your personal information:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <div className="flex items-center mb-3">
                  <Lock className="h-5 w-5 text-emerald-600 mr-2" />
                  <h4 className="font-semibold text-emerald-800">Encryption</h4>
                </div>
                <ul className="text-sm text-emerald-700 space-y-1">
                  <li>• Data encrypted in transit (TLS 1.3)</li>
                  <li>• Data encrypted at rest (AES-256)</li>
                  <li>• Secure credential storage</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="flex items-center mb-3">
                  <Database className="h-5 w-5 text-blue-600 mr-2" />
                  <h4 className="font-semibold text-blue-800">Access Controls</h4>
                </div>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Role-based access control</li>
                  <li>• Multi-factor authentication</li>
                  <li>• Regular access reviews</li>
                </ul>
              </div>
            </div>

            <ul className="list-disc pl-6 text-grey-700 space-y-2">
              <li>Regular security audits and vulnerability assessments</li>
              <li>Employee security training and background checks</li>
              <li>Incident response and breach notification procedures</li>
              <li>Secure development practices and code reviews</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-purple-100 p-2 rounded-lg mr-3">5</span>
              Your Privacy Rights
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              Under data protection laws, including GDPR, you have the following rights:
            </p>
            
            <div className="space-y-4">
              <div className="border border-grey-200 rounded-xl p-4">
                <h4 className="font-semibold text-grey-800 mb-2">Right to Access</h4>
                <p className="text-grey-700 text-sm">Request a copy of the personal information we hold about you.</p>
              </div>
              
              <div className="border border-grey-200 rounded-xl p-4">
                <h4 className="font-semibold text-grey-800 mb-2">Right to Rectification</h4>
                <p className="text-grey-700 text-sm">Request correction of inaccurate or incomplete personal information.</p>
              </div>
              
              <div className="border border-grey-200 rounded-xl p-4">
                <h4 className="font-semibold text-grey-800 mb-2">Right to Erasure</h4>
                <p className="text-grey-700 text-sm">Request deletion of your personal information in certain circumstances.</p>
              </div>
              
              <div className="border border-grey-200 rounded-xl p-4">
                <h4 className="font-semibold text-grey-800 mb-2">Right to Portability</h4>
                <p className="text-grey-700 text-sm">Request transfer of your data to another service provider.</p>
              </div>
              
              <div className="border border-grey-200 rounded-xl p-4">
                <h4 className="font-semibold text-grey-800 mb-2">Right to Object</h4>
                <p className="text-grey-700 text-sm">Object to processing of your personal information for certain purposes.</p>
              </div>
            </div>
            
            <p className="text-grey-700 leading-relaxed mt-4">
              To exercise these rights, please contact us at <strong>privacy@ticketscout.com</strong>. 
              We will respond to your request within 30 days.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-purple-100 p-2 rounded-lg mr-3">6</span>
              Data Retention
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We retain your personal information for as long as necessary to provide our services and comply with legal obligations:
            </p>
            <ul className="list-disc pl-6 text-grey-700 space-y-2">
              <li><strong>Account Data:</strong> Retained while your account is active, plus 7 years after deletion for compliance</li>
              <li><strong>Transaction Records:</strong> Retained for 7 years for tax and financial compliance</li>
              <li><strong>Usage Data:</strong> Anonymised after 3 years, aggregated data retained indefinitely</li>
              <li><strong>Communication Records:</strong> Retained for 3 years for customer service quality</li>
              <li><strong>Marketing Data:</strong> Retained until you unsubscribe, then deleted within 30 days</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-purple-100 p-2 rounded-lg mr-3">7</span>
              International Data Transfers
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              Your personal information may be transferred to and processed in countries outside the UK and EU. 
              We ensure appropriate safeguards are in place, including:
            </p>
            <ul className="list-disc pl-6 text-grey-700 space-y-2">
              <li>Adequacy decisions by the UK Information Commissioner's Office</li>
              <li>Standard Contractual Clauses approved by the European Commission</li>
              <li>Certification schemes and codes of conduct</li>
              <li>Binding corporate rules for multinational service providers</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-purple-100 p-2 rounded-lg mr-3">8</span>
              Changes to This Policy
            </h2>
            <p className="text-grey-700 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of material changes 
              by email or through our platform. The "Last updated" date indicates when the most recent changes were made.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-purple-100 p-2 rounded-lg mr-3">9</span>
              Contact Information
            </h2>
            <div className="bg-grey-50 rounded-xl p-6">
              <h4 className="font-semibold text-grey-800 mb-4">Data Protection Officer</h4>
              <div className="space-y-2 text-grey-700">
                <p><strong>Email:</strong> privacy@ticketscoutie.com</p>
                <p><strong>Address:</strong> TicketScoutie Ltd, 123 Football Lane, London, England, SW1A 1AA</p>
                <p><strong>Phone:</strong> +44 20 7123 4567</p>
              </div>
              
              <h4 className="font-semibold text-grey-800 mt-6 mb-4">Supervisory Authority</h4>
              <div className="space-y-2 text-grey-700">
                <p><strong>UK Information Commissioner's Office (ICO)</strong></p>
                <p><strong>Website:</strong> ico.org.uk</p>
                <p><strong>Phone:</strong> 0303 123 1113</p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Navigation */}
        <div className="mt-8 text-center">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/terms" className="text-purple-600 hover:text-purple-700 hover:underline">Terms of Service</Link>
            <Link to="/disclaimer" className="text-purple-600 hover:text-purple-700 hover:underline">Disclaimer</Link>
            <Link to="/gdpr" className="text-purple-600 hover:text-purple-700 hover:underline">GDPR Compliance</Link>
            <Link to="/data-processing" className="text-purple-600 hover:text-purple-700 hover:underline">Data Processing Agreement</Link>
            <Link to="/cookies" className="text-purple-600 hover:text-purple-700 hover:underline">Cookie Policy</Link>
            <Link to="/acceptable-use" className="text-purple-600 hover:text-purple-700 hover:underline">Acceptable Use Policy</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
