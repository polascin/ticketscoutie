import { Link } from 'react-router';
import { ArrowLeft, Shield, FileText, Users, Lock, Eye } from 'lucide-react';

export default function GDPRCompliance() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50">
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
              <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-3 rounded-xl mr-4">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  GDPR Compliance
                </h1>
                <p className="text-grey-600 text-sm">Last updated: 29 September 2025</p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start">
            <Shield className="h-5 w-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-green-800">
              <p className="font-semibold mb-1">Data Protection Commitment</p>
              <p>We are committed to protecting your personal data and complying with the General Data Protection Regulation (GDPR) and UK Data Protection Act 2018.</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-green-100 p-2 rounded-lg mr-3">1</span>
              Our GDPR Commitment
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              TicketScoutie is committed to protecting and respecting your privacy in accordance with the General Data Protection 
              Regulation (GDPR) and the UK Data Protection Act 2018. This document outlines how we comply with data protection 
              laws and what rights you have regarding your personal data.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
                <Lock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-semibold text-blue-800 mb-1">Data Security</h4>
                <p className="text-blue-700 text-sm">Advanced encryption and security measures</p>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                <Eye className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                <h4 className="font-semibold text-emerald-800 mb-1">Transparency</h4>
                <p className="text-emerald-700 text-sm">Clear information about data use</p>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center">
                <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <h4 className="font-semibold text-purple-800 mb-1">Your Rights</h4>
                <p className="text-purple-700 text-sm">Full control over your personal data</p>
              </div>
            </div>

            <p className="text-grey-700 leading-relaxed">
              We have implemented appropriate technical and organisational measures to ensure compliance with GDPR 
              requirements and to protect your personal data against unauthorised access, alteration, disclosure, or destruction.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-green-100 p-2 rounded-lg mr-3">2</span>
              Legal Basis for Processing
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              Under GDPR, we must have a lawful basis for processing your personal data. We rely on the following legal bases:
            </p>
            
            <div className="space-y-4">
              <div className="border border-green-200 rounded-xl p-4">
                <h4 className="font-semibold text-green-800 mb-2">Contract Performance (Article 6(1)(b))</h4>
                <p className="text-green-700 text-sm mb-2">Processing necessary for the performance of our contract with you:</p>
                <ul className="text-green-700 text-sm space-y-1">
                  <li>• Account creation and management</li>
                  <li>• Service delivery (ticket monitoring and alerts)</li>
                  <li>• Payment processing and billing</li>
                  <li>• Customer support and communication</li>
                </ul>
              </div>
              
              <div className="border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Legitimate Interests (Article 6(1)(f))</h4>
                <p className="text-blue-700 text-sm mb-2">Processing for our legitimate business interests:</p>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• Service improvement and development</li>
                  <li>• Security monitoring and fraud prevention</li>
                  <li>• Analytics and performance monitoring</li>
                  <li>• Marketing communications (where appropriate)</li>
                </ul>
              </div>
              
              <div className="border border-purple-200 rounded-xl p-4">
                <h4 className="font-semibold text-purple-800 mb-2">Consent (Article 6(1)(a))</h4>
                <p className="text-purple-700 text-sm mb-2">Processing based on your explicit consent:</p>
                <ul className="text-purple-700 text-sm space-y-1">
                  <li>• Marketing emails and promotional content</li>
                  <li>• Optional data collection for enhanced features</li>
                  <li>• Cookies and tracking technologies (where required)</li>
                  <li>• Sharing data with third parties for additional services</li>
                </ul>
              </div>
              
              <div className="border border-orange-200 rounded-xl p-4">
                <h4 className="font-semibold text-orange-800 mb-2">Legal Obligation (Article 6(1)(c))</h4>
                <p className="text-orange-700 text-sm mb-2">Processing required by law:</p>
                <ul className="text-orange-700 text-sm space-y-1">
                  <li>• Tax and financial record keeping</li>
                  <li>• Compliance with court orders</li>
                  <li>• Regulatory reporting requirements</li>
                  <li>• Anti-money laundering checks</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-green-100 p-2 rounded-lg mr-3">3</span>
              Your GDPR Rights
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              Under GDPR, you have comprehensive rights regarding your personal data. We are committed to facilitating 
              the exercise of these rights and will respond to requests within 30 days.
            </p>
            
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-3 flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Right of Access (Article 15)
                </h3>
                <p className="text-blue-700 text-sm mb-2">You have the right to request:</p>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• Confirmation that we process your personal data</li>
                  <li>• A copy of your personal data we hold</li>
                  <li>• Information about how we use your data</li>
                  <li>• Details of who we share your data with</li>
                  <li>• How long we keep your data</li>
                </ul>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-emerald-800 mb-3">Right to Rectification (Article 16)</h3>
                <p className="text-emerald-700 text-sm mb-2">You can request correction of inaccurate or incomplete data:</p>
                <ul className="text-emerald-700 text-sm space-y-1">
                  <li>• Update personal details and contact information</li>
                  <li>• Correct errors in your account information</li>
                  <li>• Add missing information to complete your profile</li>
                </ul>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-red-800 mb-3">Right to Erasure (Article 17)</h3>
                <p className="text-red-700 text-sm mb-2">You can request deletion of your data when:</p>
                <ul className="text-red-700 text-sm space-y-1">
                  <li>• Data is no longer necessary for the original purpose</li>
                  <li>• You withdraw consent and there's no other legal basis</li>
                  <li>• Data has been unlawfully processed</li>
                  <li>• Erasure is required for legal compliance</li>
                </ul>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-yellow-800 mb-3">Right to Restrict Processing (Article 18)</h3>
                <p className="text-yellow-700 text-sm mb-2">You can request restriction when:</p>
                <ul className="text-yellow-700 text-sm space-y-1">
                  <li>• You contest the accuracy of personal data</li>
                  <li>• Processing is unlawful but you don't want deletion</li>
                  <li>• We no longer need the data but you need it for legal claims</li>
                  <li>• You've objected to processing pending verification</li>
                </ul>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-purple-800 mb-3">Right to Data Portability (Article 20)</h3>
                <p className="text-purple-700 text-sm mb-2">You can request to:</p>
                <ul className="text-purple-700 text-sm space-y-1">
                  <li>• Receive your data in a structured, machine-readable format</li>
                  <li>• Transfer your data to another service provider</li>
                  <li>• Have us transmit data directly to another controller</li>
                </ul>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-orange-800 mb-3">Right to Object (Article 21)</h3>
                <p className="text-orange-700 text-sm mb-2">You can object to processing based on:</p>
                <ul className="text-orange-700 text-sm space-y-1">
                  <li>• Legitimate interests (unless we have compelling grounds)</li>
                  <li>• Direct marketing (absolute right to object)</li>
                  <li>• Scientific/historical research or statistics</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-green-100 p-2 rounded-lg mr-3">4</span>
              How to Exercise Your Rights
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We've made it easy for you to exercise your GDPR rights. You can use any of the following methods:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h4 className="font-semibold text-blue-800 mb-3">Self-Service Options</h4>
                <ul className="text-blue-700 text-sm space-y-2">
                  <li>• <strong>Account Settings:</strong> Update profile information</li>
                  <li>• <strong>Privacy Dashboard:</strong> Manage data preferences</li>
                  <li>• <strong>Download Data:</strong> Request data export</li>
                  <li>• <strong>Delete Account:</strong> Request account deletion</li>
                </ul>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
                <h4 className="font-semibold text-emerald-800 mb-3">Contact Options</h4>
                <ul className="text-emerald-700 text-sm space-y-2">
                  <li>• <strong>Email:</strong> privacy@ticketscout.com</li>
                  <li>• <strong>Data Protection Officer:</strong> dpo@ticketscout.com</li>
                  <li>• <strong>Phone:</strong> +44 20 7123 4567</li>
                  <li>• <strong>Post:</strong> GDPR Request, TicketScout Ltd</li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <h4 className="font-semibold text-yellow-800 mb-2">Response Timeframes</h4>
              <p className="text-yellow-700 text-sm mb-2">We commit to the following response times:</p>
              <ul className="text-yellow-700 text-sm space-y-1">
                <li>• <strong>Simple requests:</strong> Within 30 days (GDPR requirement)</li>
                <li>• <strong>Complex requests:</strong> Up to 60 days (with extension notification)</li>
                <li>• <strong>Urgent requests:</strong> Within 72 hours where possible</li>
                <li>• <strong>Acknowledgement:</strong> Within 5 business days</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-green-100 p-2 rounded-lg mr-3">5</span>
              Data Protection by Design
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We implement data protection by design and by default, ensuring privacy considerations are built 
              into all our systems and processes from the outset.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Technical Measures</h4>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• End-to-end encryption</li>
                    <li>• Data minimisation principles</li>
                    <li>• Regular security audits</li>
                    <li>• Access controls and monitoring</li>
                    <li>• Automated data retention policies</li>
                  </ul>
                </div>
                
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                  <h4 className="font-semibold text-emerald-800 mb-2">Organisational Measures</h4>
                  <ul className="text-emerald-700 text-sm space-y-1">
                    <li>• Staff training on data protection</li>
                    <li>• Privacy impact assessments</li>
                    <li>• Data processing records</li>
                    <li>• Incident response procedures</li>
                    <li>• Regular compliance reviews</li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                  <h4 className="font-semibold text-purple-800 mb-2">Privacy by Default</h4>
                  <ul className="text-purple-700 text-sm space-y-1">
                    <li>• Minimum data collection</li>
                    <li>• Opt-in consent mechanisms</li>
                    <li>• Privacy-friendly settings</li>
                    <li>• Clear privacy notices</li>
                    <li>• Regular consent renewal</li>
                  </ul>
                </div>
                
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                  <h4 className="font-semibold text-orange-800 mb-2">Accountability</h4>
                  <ul className="text-orange-700 text-sm space-y-1">
                    <li>• Documented compliance measures</li>
                    <li>• Regular training and awareness</li>
                    <li>• Third-party audits</li>
                    <li>• Breach notification procedures</li>
                    <li>• Compliance monitoring</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-green-100 p-2 rounded-lg mr-3">6</span>
              International Data Transfers
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              When we transfer your personal data outside the UK/EEA, we ensure appropriate safeguards are in place:
            </p>
            
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Transfer Safeguards</h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• Adequacy decisions by UK Information Commissioner</li>
                  <li>• Standard Contractual Clauses (SCCs)</li>
                  <li>• Binding Corporate Rules where applicable</li>
                  <li>• Certification schemes and codes of conduct</li>
                </ul>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-2">Transfer Impact Assessments</h4>
                <p className="text-emerald-700 text-sm">
                  We conduct Transfer Impact Assessments (TIAs) to ensure that the level of protection 
                  afforded to personal data is not undermined by transfers to third countries.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-green-100 p-2 rounded-lg mr-3">7</span>
              Data Breach Procedures
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              In the unlikely event of a data breach, we have comprehensive procedures to minimise impact and 
              comply with notification requirements.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-red-600 mb-2">72 Hours</div>
                <div className="text-sm text-red-700">Supervisory authority notification (if high risk)</div>
              </div>
              
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">Without Delay</div>
                <div className="text-sm text-orange-700">Individual notification (if high risk to rights)</div>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="text-sm text-blue-700">Incident response team availability</div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-green-100 p-2 rounded-lg mr-3">8</span>
              Supervisory Authority
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              You have the right to lodge a complaint with the supervisory authority if you believe we have 
              not complied with GDPR requirements.
            </p>
            
            <div className="bg-grey-50 rounded-xl p-6">
              <h4 className="font-semibold text-grey-800 mb-4">UK Information Commissioner's Office (ICO)</h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-medium text-grey-800 mb-2">Contact Information</h5>
                  <div className="space-y-1 text-grey-700 text-sm">
                    <p><strong>Website:</strong> ico.org.uk</p>
                    <p><strong>Phone:</strong> 0303 123 1113</p>
                    <p><strong>Email:</strong> icocasework@ico.org.uk</p>
                  </div>
                </div>
                
                <div>
                  <h5 className="font-medium text-grey-800 mb-2">Postal Address</h5>
                  <div className="space-y-1 text-grey-700 text-sm">
                    <p>Information Commissioner's Office</p>
                    <p>Wycliffe House, Water Lane</p>
                    <p>Wilmslow, Cheshire</p>
                    <p>SK9 5AF</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-green-100 p-2 rounded-lg mr-3">9</span>
              Contact Our Data Protection Officer
            </h2>
            <div className="bg-green-50 rounded-xl p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-green-800 mb-3">GDPR Enquiries</h4>
                  <div className="space-y-2 text-green-700 text-sm">
                    <p><strong>Email:</strong> dpo@ticketscout.com</p>
                    <p><strong>Privacy Team:</strong> privacy@ticketscout.com</p>
                    <p><strong>Phone:</strong> +44 20 7123 4567</p>
                    <p><strong>Subject Line:</strong> "GDPR Enquiry"</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-green-800 mb-3">Postal Address</h4>
                  <div className="space-y-1 text-green-700 text-sm">
                    <p>Data Protection Officer</p>
                    <p>TicketScoutie Ltd</p>
                    <p>123 Football Lane</p>
                    <p>London, England</p>
                    <p>SW1A 1AA</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Navigation */}
        <div className="mt-8 text-center">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/terms" className="text-green-600 hover:text-green-700 hover:underline">Terms of Service</Link>
            <Link to="/privacy" className="text-green-600 hover:text-green-700 hover:underline">Privacy Policy</Link>
            <Link to="/disclaimer" className="text-green-600 hover:text-green-700 hover:underline">Disclaimer</Link>
            <Link to="/data-processing" className="text-green-600 hover:text-green-700 hover:underline">Data Processing Agreement</Link>
            <Link to="/cookies" className="text-green-600 hover:text-green-700 hover:underline">Cookie Policy</Link>
            <Link to="/acceptable-use" className="text-green-600 hover:text-green-700 hover:underline">Acceptable Use Policy</Link>
            <Link to="/legal-notices" className="text-green-600 hover:text-green-700 hover:underline">Legal Notices</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
