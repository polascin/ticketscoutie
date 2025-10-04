import { Link } from 'react-router';
import { ArrowLeft, FileText, Shield, Database, Lock, Users } from 'lucide-react';

export default function DataProcessingAgreement() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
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
              <div className="bg-gradient-to-r from-indigo-100 to-purple-100 p-3 rounded-xl mr-4">
                <FileText className="h-6 w-6 text-indigo-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Data Processing Agreement
                </h1>
                <p className="text-grey-600 text-sm">Last updated: 29 September 2025</p>
              </div>
            </div>
          </div>
          
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex items-start">
            <Database className="h-5 w-5 text-indigo-600 mr-3 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-indigo-800">
              <p className="font-semibold mb-1">GDPR Article 28 Compliance</p>
              <p>This Data Processing Agreement governs how we process personal data on your behalf and ensures compliance with GDPR requirements.</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-indigo-100 p-2 rounded-lg mr-3">1</span>
              Introduction and Definitions
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              This Data Processing Agreement ("DPA") forms part of the Terms of Service between you ("Data Controller") 
              and TicketScout Ltd ("Data Processor") regarding the processing of personal data in accordance with the 
              General Data Protection Regulation (GDPR) and UK Data Protection Act 2018.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-3">Key Definitions</h4>
                <dl className="text-blue-700 text-sm space-y-2">
                  <dt className="font-medium">Data Controller:</dt>
                  <dd>You, the customer using TicketScout services</dd>
                  
                  <dt className="font-medium">Data Processor:</dt>
                  <dd>TicketScout Ltd and its authorised personnel</dd>
                  
                  <dt className="font-medium">Personal Data:</dt>
                  <dd>Any information relating to an identified or identifiable person</dd>
                  
                  <dt className="font-medium">Processing:</dt>
                  <dd>Any operation performed on personal data</dd>
                </dl>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-3">Processing Activities</h4>
                <ul className="text-emerald-700 text-sm space-y-1">
                  <li>• Account management and authentication</li>
                  <li>• Ticket monitoring and alert services</li>
                  <li>• Automated registration and purchasing</li>
                  <li>• Payment processing and billing</li>
                  <li>• Customer support and communication</li>
                  <li>• Service analytics and improvement</li>
                </ul>
              </div>
            </div>

            <p className="text-grey-700 leading-relaxed">
              This DPA applies to all personal data processed by TicketScout on your behalf in connection with 
              the provision of our services, including data about you and any third parties for whom you act as controller.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-indigo-100 p-2 rounded-lg mr-3">2</span>
              Data Processing Details
            </h2>
            
            <div className="space-y-6">
              <div className="border border-grey-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-grey-800 mb-3 flex items-center">
                  <Database className="h-5 w-5 text-indigo-600 mr-2" />
                  Subject Matter and Nature of Processing
                </h3>
                <p className="text-grey-700 text-sm mb-3">
                  <strong>Subject Matter:</strong> Provision of football ticket monitoring, alert services, and automated purchasing solutions.
                </p>
                <p className="text-grey-700 text-sm mb-3">
                  <strong>Nature of Processing:</strong> Collection, storage, organisation, structuring, use, transmission, 
                  combination, restriction, erasure, and destruction of personal data.
                </p>
                <p className="text-grey-700 text-sm">
                  <strong>Purpose of Processing:</strong> To provide ticket monitoring services, send availability alerts, 
                  execute automated registrations and purchases, and manage customer relationships.
                </p>
              </div>

              <div className="border border-grey-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-grey-800 mb-3 flex items-center">
                  <Users className="h-5 w-5 text-indigo-600 mr-2" />
                  Categories of Data Subjects
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="text-grey-700 text-sm space-y-1">
                    <li>• TicketScout account holders</li>
                    <li>• Service users and subscribers</li>
                    <li>• Customer support contacts</li>
                    <li>• Payment cardholders</li>
                  </ul>
                  <ul className="text-grey-700 text-sm space-y-1">
                    <li>• Third-party platform users</li>
                    <li>• Emergency contacts</li>
                    <li>• Authorised representatives</li>
                    <li>• Website visitors (limited data)</li>
                  </ul>
                </div>
              </div>

              <div className="border border-grey-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-grey-800 mb-3">Categories of Personal Data</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-medium text-grey-800 mb-2">Identity Data</h4>
                    <ul className="text-grey-700 text-sm space-y-1">
                      <li>• Name and title</li>
                      <li>• Date of birth</li>
                      <li>• Gender</li>
                      <li>• Identification documents</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-grey-800 mb-2">Contact Data</h4>
                    <ul className="text-grey-700 text-sm space-y-1">
                      <li>• Email addresses</li>
                      <li>• Phone numbers</li>
                      <li>• Postal addresses</li>
                      <li>• Social media profiles</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-grey-800 mb-2">Technical Data</h4>
                    <ul className="text-grey-700 text-sm space-y-1">
                      <li>• IP addresses</li>
                      <li>• Browser information</li>
                      <li>• Device identifiers</li>
                      <li>• Usage patterns</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-4 grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-grey-800 mb-2">Financial Data</h4>
                    <ul className="text-grey-700 text-sm space-y-1">
                      <li>• Payment card details (tokenised)</li>
                      <li>• Bank account information</li>
                      <li>• Transaction history</li>
                      <li>• Billing addresses</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-grey-800 mb-2">Preference Data</h4>
                    <ul className="text-grey-700 text-sm space-y-1">
                      <li>• Favourite teams and leagues</li>
                      <li>• Notification preferences</li>
                      <li>• Service configuration</li>
                      <li>• Marketing preferences</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-indigo-100 p-2 rounded-lg mr-3">3</span>
              Processor Obligations
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              As your Data Processor, TicketScout commits to the following obligations under GDPR Article 28:
            </p>
            
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Processing Instructions</h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• Process personal data only on documented instructions from you</li>
                  <li>• Inform you immediately if instructions violate GDPR or other data protection laws</li>
                  <li>• Not process personal data for our own purposes unless required by law</li>
                  <li>• Maintain records of all processing activities</li>
                </ul>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-2">Confidentiality and Security</h4>
                <ul className="text-emerald-700 text-sm space-y-1">
                  <li>• Ensure personnel are bound by confidentiality obligations</li>
                  <li>• Implement appropriate technical and organisational security measures</li>
                  <li>• Regularly test and evaluate security effectiveness</li>
                  <li>• Protect against unauthorised access, alteration, disclosure, or destruction</li>
                </ul>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                <h4 className="font-semibold text-purple-800 mb-2">Sub-processing and Transfers</h4>
                <ul className="text-purple-700 text-sm space-y-1">
                  <li>• Obtain your consent before engaging sub-processors</li>
                  <li>• Ensure sub-processors provide same level of data protection</li>
                  <li>• Remain fully liable for sub-processor performance</li>
                  <li>• Implement appropriate safeguards for international transfers</li>
                </ul>
              </div>
              
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                <h4 className="font-semibold text-orange-800 mb-2">Data Subject Rights and Assistance</h4>
                <ul className="text-orange-700 text-sm space-y-1">
                  <li>• Assist you in responding to data subject requests</li>
                  <li>• Provide technical and organisational measures to support compliance</li>
                  <li>• Assist with data protection impact assessments when required</li>
                  <li>• Cooperate with supervisory authority investigations</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-indigo-100 p-2 rounded-lg mr-3">4</span>
              Technical and Organisational Measures
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We implement comprehensive security measures to protect personal data throughout its lifecycle:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                    <Lock className="h-4 w-4 mr-2" />
                    Technical Measures
                  </h4>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• AES-256 encryption at rest</li>
                    <li>• TLS 1.3 encryption in transit</li>
                    <li>• Multi-factor authentication</li>
                    <li>• Role-based access controls</li>
                    <li>• Regular security patching</li>
                    <li>• Intrusion detection systems</li>
                    <li>• Automated backup systems</li>
                    <li>• Data loss prevention tools</li>
                  </ul>
                </div>
                
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                  <h4 className="font-semibold text-emerald-800 mb-2 flex items-center">
                    <Shield className="h-4 w-4 mr-2" />
                    Physical Security
                  </h4>
                  <ul className="text-emerald-700 text-sm space-y-1">
                    <li>• Secure data centre facilities</li>
                    <li>• 24/7 physical security monitoring</li>
                    <li>• Biometric access controls</li>
                    <li>• Environmental monitoring</li>
                    <li>• Secure equipment disposal</li>
                    <li>• Redundant power systems</li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                  <h4 className="font-semibold text-purple-800 mb-2">Organisational Measures</h4>
                  <ul className="text-purple-700 text-sm space-y-1">
                    <li>• Data protection training programmes</li>
                    <li>• Background checks for personnel</li>
                    <li>• Incident response procedures</li>
                    <li>• Regular compliance audits</li>
                    <li>• Data retention policies</li>
                    <li>• Vendor security assessments</li>
                    <li>• Business continuity planning</li>
                    <li>• Change management controls</li>
                  </ul>
                </div>
                
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                  <h4 className="font-semibold text-orange-800 mb-2">Monitoring and Testing</h4>
                  <ul className="text-orange-700 text-sm space-y-1">
                    <li>• Continuous security monitoring</li>
                    <li>• Regular penetration testing</li>
                    <li>• Vulnerability assessments</li>
                    <li>• Security awareness testing</li>
                    <li>• Compliance monitoring</li>
                    <li>• Third-party security audits</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-indigo-100 p-2 rounded-lg mr-3">5</span>
              Sub-processors
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We may engage third-party sub-processors to assist in providing our services. All sub-processors 
              are carefully vetted and contractually bound to the same data protection standards.
            </p>
            
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Current Sub-processors</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-blue-200">
                        <th className="text-left p-2 text-blue-800">Service Provider</th>
                        <th className="text-left p-2 text-blue-800">Service</th>
                        <th className="text-left p-2 text-blue-800">Location</th>
                        <th className="text-left p-2 text-blue-800">Safeguards</th>
                      </tr>
                    </thead>
                    <tbody className="text-blue-700">
                      <tr className="border-b border-blue-100">
                        <td className="p-2">Cloudflare</td>
                        <td className="p-2">CDN & Security</td>
                        <td className="p-2">Global</td>
                        <td className="p-2">SCCs, Adequacy</td>
                      </tr>
                      <tr className="border-b border-blue-100">
                        <td className="p-2">Stripe</td>
                        <td className="p-2">Payment Processing</td>
                        <td className="p-2">UK/EU/US</td>
                        <td className="p-2">Adequacy, SCCs</td>
                      </tr>
                      <tr className="border-b border-blue-100">
                        <td className="p-2">Twilio</td>
                        <td className="p-2">SMS Services</td>
                        <td className="p-2">UK/EU/US</td>
                        <td className="p-2">SCCs</td>
                      </tr>
                      <tr>
                        <td className="p-2">AWS</td>
                        <td className="p-2">Cloud Infrastructure</td>
                        <td className="p-2">UK/EU</td>
                        <td className="p-2">Adequacy, DPA</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-2">Sub-processor Changes</h4>
                <ul className="text-emerald-700 text-sm space-y-1">
                  <li>• We will inform you of any intended changes to sub-processors</li>
                  <li>• You have the right to object to new sub-processors</li>
                  <li>• We maintain an up-to-date list of all sub-processors</li>
                  <li>• All sub-processors must meet our data protection standards</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-indigo-100 p-2 rounded-lg mr-3">6</span>
              Data Retention and Deletion
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We implement clear data retention and deletion policies to ensure personal data is not kept longer than necessary:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Retention Periods</h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• Account data: Duration of service + 7 years</li>
                  <li>• Transaction records: 7 years (regulatory)</li>
                  <li>• Support communications: 3 years</li>
                  <li>• Marketing data: Until consent withdrawn</li>
                  <li>• Analytics data: 26 months (anonymised)</li>
                  <li>• Log files: 12 months</li>
                </ul>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-2">Deletion Procedures</h4>
                <ul className="text-emerald-700 text-sm space-y-1">
                  <li>• Automated deletion systems</li>
                  <li>• Secure data destruction methods</li>
                  <li>• Certificate of destruction provided</li>
                  <li>• Backup system purging</li>
                  <li>• Sub-processor deletion coordination</li>
                  <li>• Verification and audit trails</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-indigo-100 p-2 rounded-lg mr-3">7</span>
              Data Breach Notification
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              In the event of a personal data breach, we have established procedures to ensure timely notification and response:
            </p>
            
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-red-600 mb-2">24 Hours</div>
                <div className="text-sm text-red-700">Initial notification to you of any personal data breach</div>
              </div>
              
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">72 Hours</div>
                <div className="text-sm text-orange-700">Detailed breach report with impact assessment</div>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-blue-600 mb-2">Ongoing</div>
                <div className="text-sm text-blue-700">Regular updates on investigation and remediation</div>
              </div>
            </div>

            <div className="bg-grey-50 border border-grey-200 rounded-xl p-4">
              <h4 className="font-semibold text-grey-800 mb-2">Breach Information Provided</h4>
              <ul className="text-grey-700 text-sm space-y-1">
                <li>• Nature and circumstances of the breach</li>
                <li>• Categories and approximate number of data subjects affected</li>
                <li>• Categories and approximate number of personal data records affected</li>
                <li>• Likely consequences of the breach</li>
                <li>• Measures taken or proposed to address the breach</li>
                <li>• Contact details for further information</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-indigo-100 p-2 rounded-lg mr-3">8</span>
              Audit Rights and Compliance
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We provide audit rights and compliance verification to ensure transparency and accountability:
            </p>
            
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Audit Information Available</h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• Annual compliance reports and certifications</li>
                  <li>• Third-party security audit results</li>
                  <li>• Data processing activity records</li>
                  <li>• Sub-processor compliance documentation</li>
                  <li>• Security incident reports</li>
                  <li>• Data protection training records</li>
                </ul>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-2">Audit Process</h4>
                <ul className="text-emerald-700 text-sm space-y-1">
                  <li>• Request audits with reasonable notice</li>
                  <li>• Audits conducted during business hours</li>
                  <li>• Access to relevant personnel and documentation</li>
                  <li>• Confidentiality agreements required</li>
                  <li>• Findings shared in written report</li>
                  <li>• Remediation timeline agreed upon</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-indigo-100 p-2 rounded-lg mr-3">9</span>
              Term and Termination
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              This DPA remains in effect for the duration of our service agreement and includes specific termination provisions:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Upon Termination</h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• Return or delete all personal data as instructed</li>
                  <li>• Provide certification of deletion</li>
                  <li>• Ensure sub-processors delete data</li>
                  <li>• Maintain confidentiality obligations</li>
                  <li>• Preserve data required by law</li>
                </ul>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-2">Data Portability</h4>
                <ul className="text-emerald-700 text-sm space-y-1">
                  <li>• Provide data in structured format</li>
                  <li>• Assist with data migration</li>
                  <li>• Support transition to new processor</li>
                  <li>• Maintain service during transition</li>
                  <li>• Reasonable assistance charges may apply</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-indigo-100 p-2 rounded-lg mr-3">10</span>
              Contact Information
            </h2>
            <div className="bg-indigo-50 rounded-xl p-6">
              <h4 className="font-semibold text-indigo-800 mb-4">Data Protection Contacts</h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h5 className="font-medium text-indigo-800 mb-2">Data Protection Officer</h5>
                  <div className="space-y-1 text-indigo-700 text-sm">
                    <p><strong>Email:</strong> dpo@ticketscout.com</p>
                    <p><strong>Phone:</strong> +44 20 7123 4567</p>
                    <p><strong>Subject:</strong> "DPA Enquiry"</p>
                  </div>
                </div>
                
                <div>
                  <h5 className="font-medium text-indigo-800 mb-2">Legal Department</h5>
                  <div className="space-y-1 text-indigo-700 text-sm">
                    <p><strong>Email:</strong> legal@ticketscout.com</p>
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
            <Link to="/terms" className="text-indigo-600 hover:text-indigo-700 hover:underline">Terms of Service</Link>
            <Link to="/privacy" className="text-indigo-600 hover:text-indigo-700 hover:underline">Privacy Policy</Link>
            <Link to="/disclaimer" className="text-indigo-600 hover:text-indigo-700 hover:underline">Disclaimer</Link>
            <Link to="/gdpr" className="text-indigo-600 hover:text-indigo-700 hover:underline">GDPR Compliance</Link>
            <Link to="/cookies" className="text-indigo-600 hover:text-indigo-700 hover:underline">Cookie Policy</Link>
            <Link to="/acceptable-use" className="text-indigo-600 hover:text-indigo-700 hover:underline">Acceptable Use Policy</Link>
            <Link to="/legal-notices" className="text-indigo-600 hover:text-indigo-700 hover:underline">Legal Notices</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
