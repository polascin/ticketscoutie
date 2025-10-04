import { Link } from 'react-router';
import { ArrowLeft, Shield, AlertTriangle, Users, Ban } from 'lucide-react';

export default function AcceptableUsePolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-pink-50">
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
              <div className="bg-gradient-to-r from-red-100 to-pink-100 p-3 rounded-xl mr-4">
                <Shield className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                  Acceptable Use Policy
                </h1>
                <p className="text-grey-600 text-sm">Last updated: 29 September 2025</p>
              </div>
            </div>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start">
            <AlertTriangle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-red-800">
              <p className="font-semibold mb-1">Important Guidelines</p>
              <p>This policy outlines acceptable behaviour when using TicketScout. Violations may result in account suspension or termination.</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-red-100 p-2 rounded-lg mr-3">1</span>
              Purpose and Scope
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              This Acceptable Use Policy ("AUP") governs your use of TicketScout's services, including our website, 
              mobile applications, automated purchasing tools, and any related services. This policy is designed to 
              protect TicketScout, our users, and third-party platforms from harmful or inappropriate behaviour.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-2 flex items-center">
                  <Users className="h-4 w-4 mr-2" />
                  Who This Applies To
                </h4>
                <ul className="text-emerald-700 text-sm space-y-1">
                  <li>• All TicketScout users</li>
                  <li>• Free and paid subscribers</li>
                  <li>• Trial users and visitors</li>
                  <li>• Third-party integrators</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                  <Shield className="h-4 w-4 mr-2" />
                  What This Covers
                </h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• Platform usage and behaviour</li>
                  <li>• Automated service use</li>
                  <li>• Third-party interactions</li>
                  <li>• Content and communications</li>
                </ul>
              </div>
            </div>

            <p className="text-grey-700 leading-relaxed">
              By using our services, you agree to comply with this AUP in addition to our Terms of Service. 
              Violations may result in warnings, account restrictions, suspension, or permanent termination.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-red-100 p-2 rounded-lg mr-3">2</span>
              Acceptable Use Guidelines
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              You may use TicketScout for lawful purposes in accordance with our Terms of Service. Acceptable uses include:
            </p>
            
            <div className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-2">✅ Permitted Activities</h4>
                <ul className="text-emerald-700 text-sm space-y-2">
                  <li>• Monitoring ticket availability for personal use</li>
                  <li>• Setting up alerts for matches you wish to attend</li>
                  <li>• Using automated purchasing for legitimate ticket acquisition</li>
                  <li>• Sharing your own experiences and reviews</li>
                  <li>• Providing feedback and suggestions to improve our service</li>
                  <li>• Using our service within reasonable usage limits</li>
                  <li>• Complying with third-party platform terms of service</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">🤝 Responsible Use</h4>
                <ul className="text-blue-700 text-sm space-y-2">
                  <li>• Respect rate limits and system resources</li>
                  <li>• Use tickets purchased through our service for personal attendance</li>
                  <li>• Report technical issues and security vulnerabilities responsibly</li>
                  <li>• Maintain accurate account information</li>
                  <li>• Respect other users' privacy and rights</li>
                  <li>• Follow applicable laws and regulations</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-red-100 p-2 rounded-lg mr-3">3</span>
              Prohibited Activities
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              The following activities are strictly prohibited when using TicketScout:
            </p>
            
            <div className="space-y-6">
              <div className="border border-red-200 rounded-xl p-6 bg-red-50">
                <h3 className="text-lg font-semibold text-red-800 mb-3 flex items-center">
                  <Ban className="h-5 w-5 mr-2" />
                  Commercial Misuse and Resale
                </h3>
                <ul className="text-red-700 text-sm space-y-2">
                  <li>• <strong>Ticket Touting:</strong> Purchasing tickets for resale at inflated prices</li>
                  <li>• <strong>Commercial Exploitation:</strong> Using our service for business purposes without authorisation</li>
                  <li>• <strong>Bulk Purchasing:</strong> Acquiring excessive quantities of tickets to corner the market</li>
                  <li>• <strong>Scalping Operations:</strong> Systematic acquisition of tickets for profit</li>
                  <li>• <strong>Secondary Market Sales:</strong> Reselling tickets purchased through our automated services</li>
                </ul>
              </div>

              <div className="border border-orange-200 rounded-xl p-6 bg-orange-50">
                <h3 className="text-lg font-semibold text-orange-800 mb-3">System Abuse and Technical Violations</h3>
                <ul className="text-orange-700 text-sm space-y-2">
                  <li>• <strong>Service Overload:</strong> Excessive API calls or system requests</li>
                  <li>• <strong>Circumvention:</strong> Bypassing rate limits, security measures, or access controls</li>
                  <li>• <strong>Multiple Accounts:</strong> Creating multiple accounts to evade restrictions</li>
                  <li>• <strong>System Interference:</strong> Attempts to disrupt or damage our infrastructure</li>
                  <li>• <strong>Reverse Engineering:</strong> Attempting to reverse engineer our algorithms or systems</li>
                  <li>• <strong>Data Scraping:</strong> Unauthorised extraction of data beyond intended use</li>
                </ul>
              </div>

              <div className="border border-purple-200 rounded-xl p-6 bg-purple-50">
                <h3 className="text-lg font-semibold text-purple-800 mb-3">Account and Security Violations</h3>
                <ul className="text-purple-700 text-sm space-y-2">
                  <li>• <strong>Account Sharing:</strong> Sharing login credentials with unauthorised parties</li>
                  <li>• <strong>False Information:</strong> Providing fraudulent or misleading account details</li>
                  <li>• <strong>Identity Theft:</strong> Impersonating other users or entities</li>
                  <li>• <strong>Credential Harvesting:</strong> Attempting to obtain other users' login information</li>
                  <li>• <strong>Security Testing:</strong> Unauthorised penetration testing or vulnerability scanning</li>
                </ul>
              </div>

              <div className="border border-blue-200 rounded-xl p-6 bg-blue-50">
                <h3 className="text-lg font-semibold text-blue-800 mb-3">Third-Party Platform Violations</h3>
                <ul className="text-blue-700 text-sm space-y-2">
                  <li>• <strong>Terms Violations:</strong> Knowingly violating ticket platform terms of service</li>
                  <li>• <strong>Platform Abuse:</strong> Using our service to harm or exploit third-party platforms</li>
                  <li>• <strong>Fraud:</strong> Engaging in fraudulent transactions or payment disputes</li>
                  <li>• <strong>Bot Detection Evasion:</strong> Deliberately circumventing anti-bot measures</li>
                  <li>• <strong>Account Manipulation:</strong> Creating fake accounts on ticket platforms</li>
                </ul>
              </div>

              <div className="border border-grey-200 rounded-xl p-6 bg-grey-50">
                <h3 className="text-lg font-semibold text-grey-800 mb-3">Legal and Ethical Violations</h3>
                <ul className="text-grey-700 text-sm space-y-2">
                  <li>• <strong>Illegal Activities:</strong> Any use that violates applicable laws or regulations</li>
                  <li>• <strong>Harassment:</strong> Abusing, threatening, or harassing other users or staff</li>
                  <li>• <strong>Discrimination:</strong> Content or behaviour that discriminates against protected groups</li>
                  <li>• <strong>Hate Speech:</strong> Offensive, abusive, or inflammatory communications</li>
                  <li>• <strong>Copyright Infringement:</strong> Unauthorised use of copyrighted materials</li>
                  <li>• <strong>Privacy Violations:</strong> Sharing others' personal information without consent</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-red-100 p-2 rounded-lg mr-3">4</span>
              Usage Limits and Fair Use
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              To ensure fair access and system stability, we implement usage limits:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">API and Request Limits</h4>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Maximum requests per minute/hour</li>
                    <li>• Concurrent operation limits</li>
                    <li>• Data transfer restrictions</li>
                    <li>• Alert frequency limitations</li>
                  </ul>
                </div>
                
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                  <h4 className="font-semibold text-emerald-800 mb-2">Account Restrictions</h4>
                  <ul className="text-emerald-700 text-sm space-y-1">
                    <li>• One account per person</li>
                    <li>• Plan-based feature limits</li>
                    <li>• Geographic usage restrictions</li>
                    <li>• Age and identity requirements</li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                  <h4 className="font-semibold text-purple-800 mb-2">Automated Service Limits</h4>
                  <ul className="text-purple-700 text-sm space-y-1">
                    <li>• Purchase attempt frequency</li>
                    <li>• Platform interaction limits</li>
                    <li>• Simultaneous operation caps</li>
                    <li>• Success rate monitoring</li>
                  </ul>
                </div>
                
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                  <h4 className="font-semibold text-orange-800 mb-2">Fair Use Principles</h4>
                  <ul className="text-orange-700 text-sm space-y-1">
                    <li>• Reasonable resource consumption</li>
                    <li>• No excessive platform load</li>
                    <li>• Respect for other users</li>
                    <li>• Commercial use restrictions</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-red-100 p-2 rounded-lg mr-3">5</span>
              Enforcement and Penalties
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We take violations of this AUP seriously and will take appropriate action to protect our service and users:
            </p>
            
            <div className="space-y-4">
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Warning System</h4>
                <p className="text-yellow-700 text-sm mb-2">First-time or minor violations may result in:</p>
                <ul className="text-yellow-700 text-sm space-y-1">
                  <li>• Email warnings and education</li>
                  <li>• Temporary feature restrictions</li>
                  <li>• Mandatory acknowledgment of policies</li>
                  <li>• Account monitoring and review</li>
                </ul>
              </div>
              
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                <h4 className="font-semibold text-orange-800 mb-2">🚫 Account Restrictions</h4>
                <p className="text-orange-700 text-sm mb-2">Repeated or moderate violations may result in:</p>
                <ul className="text-orange-700 text-sm space-y-1">
                  <li>• Temporary account suspension (1-30 days)</li>
                  <li>• Feature limitations or downgrades</li>
                  <li>• Increased monitoring and restrictions</li>
                  <li>• Requirement for additional verification</li>
                </ul>
              </div>
              
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <h4 className="font-semibold text-red-800 mb-2">❌ Account Termination</h4>
                <p className="text-red-700 text-sm mb-2">Severe or repeated violations may result in:</p>
                <ul className="text-red-700 text-sm space-y-1">
                  <li>• Permanent account termination</li>
                  <li>• IP address or device blocking</li>
                  <li>• Forfeiture of unused subscription credits</li>
                  <li>• Legal action for damages or losses</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-6 bg-grey-50 border border-grey-200 rounded-xl p-4">
              <h4 className="font-semibold text-grey-800 mb-2">Appeals Process</h4>
              <p className="text-grey-700 text-sm">
                If you believe your account has been restricted in error, you may appeal by contacting 
                <strong> appeals@ticketscout.com</strong> within 14 days of the restriction. Include your 
                account details and explanation of the circumstances.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-red-100 p-2 rounded-lg mr-3">6</span>
              Reporting Violations
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We encourage users to report violations of this policy to help maintain a safe and fair environment:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-3">How to Report</h4>
                <div className="space-y-2 text-blue-700 text-sm">
                  <p><strong>Email:</strong> abuse@ticketscout.com</p>
                  <p><strong>Subject:</strong> "AUP Violation Report"</p>
                  <p><strong>Include:</strong></p>
                  <ul className="ml-4 space-y-1">
                    <li>• User account or details</li>
                    <li>• Description of violation</li>
                    <li>• Evidence or screenshots</li>
                    <li>• Date and time of incident</li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-3">What We Do</h4>
                <ul className="text-emerald-700 text-sm space-y-1">
                  <li>• Review all reports promptly</li>
                  <li>• Investigate thoroughly and fairly</li>
                  <li>• Take appropriate enforcement action</li>
                  <li>• Protect reporter anonymity</li>
                  <li>• Provide updates on serious cases</li>
                  <li>• Maintain detailed records</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-red-100 p-2 rounded-lg mr-3">7</span>
              Compliance with Laws and Third-Party Terms
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              You are responsible for ensuring your use of TicketScout complies with all applicable laws and third-party terms:
            </p>
            
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Legal Compliance</h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• Consumer protection laws</li>
                  <li>• Data protection regulations (GDPR, DPA 2018)</li>
                  <li>• Computer crime and cybersecurity laws</li>
                  <li>• Intellectual property rights</li>
                  <li>• Competition and antitrust laws</li>
                </ul>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                <h4 className="font-semibold text-purple-800 mb-2">Third-Party Platform Terms</h4>
                <ul className="text-purple-700 text-sm space-y-1">
                  <li>• Ticket platform terms of service</li>
                  <li>• Social media platform policies</li>
                  <li>• Payment processor requirements</li>
                  <li>• Sports organisation regulations</li>
                  <li>• Venue-specific terms and conditions</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-red-100 p-2 rounded-lg mr-3">8</span>
              Policy Updates and Changes
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We may update this Acceptable Use Policy to reflect changes in our services, technology, or legal requirements:
            </p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <h4 className="font-semibold text-blue-800 mb-2">Update Process</h4>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• Notification via email and platform notices</li>
                <li>• 30 days advance notice for material changes</li>
                <li>• Updated "Last modified" date</li>
                <li>• Continued use constitutes acceptance</li>
                <li>• Right to terminate if you disagree</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-red-100 p-2 rounded-lg mr-3">9</span>
              Contact Information
            </h2>
            <div className="bg-grey-50 rounded-xl p-6">
              <h4 className="font-semibold text-grey-800 mb-4">Policy Enquiries and Reports</h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-medium text-grey-800 mb-2">General Enquiries</h5>
                  <div className="space-y-1 text-grey-700 text-sm">
                    <p><strong>Email:</strong> legal@ticketscout.com</p>
                    <p><strong>Phone:</strong> +44 20 7123 4567</p>
                  </div>
                </div>
                
                <div>
                  <h5 className="font-medium text-grey-800 mb-2">Abuse Reports</h5>
                  <div className="space-y-1 text-grey-700 text-sm">
                    <p><strong>Email:</strong> abuse@ticketscout.com</p>
                    <p><strong>Appeals:</strong> appeals@ticketscout.com</p>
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
            <Link to="/terms" className="text-red-600 hover:text-red-700 hover:underline">Terms of Service</Link>
            <Link to="/privacy" className="text-red-600 hover:text-red-700 hover:underline">Privacy Policy</Link>
            <Link to="/disclaimer" className="text-red-600 hover:text-red-700 hover:underline">Disclaimer</Link>
            <Link to="/gdpr" className="text-red-600 hover:text-red-700 hover:underline">GDPR Compliance</Link>
            <Link to="/data-processing" className="text-red-600 hover:text-red-700 hover:underline">Data Processing Agreement</Link>
            <Link to="/cookies" className="text-red-600 hover:text-red-700 hover:underline">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
