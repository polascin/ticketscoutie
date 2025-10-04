import { Link } from 'react-router';
import { ArrowLeft, Scale, Building, FileText, Globe, Phone } from 'lucide-react';

export default function LegalNotices() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-stone-50 to-neutral-50">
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
              <div className="bg-gradient-to-r from-stone-100 to-neutral-100 p-3 rounded-xl mr-4">
                <Scale className="h-6 w-6 text-stone-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-stone-600 to-neutral-600 bg-clip-text text-transparent">
                  Legal Notices
                </h1>
                <p className="text-grey-600 text-sm">Last updated: 29 September 2025</p>
              </div>
            </div>
          </div>
          
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 flex items-start">
            <FileText className="h-5 w-5 text-stone-600 mr-3 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-stone-800">
              <p className="font-semibold mb-1">Corporate and Legal Information</p>
              <p>This page contains important legal and regulatory information about TicketScoutie Ltd and our services.</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-stone-100 p-2 rounded-lg mr-3">1</span>
              Company Information
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center">
                  <Building className="h-5 w-5 mr-2" />
                  Corporate Details
                </h3>
                <dl className="space-y-3 text-blue-700 text-sm">
                  <div>
                    <dt className="font-semibold">Company Name:</dt>
                    <dd>TicketScoutie Ltd</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Company Number:</dt>
                    <dd>12345678</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Incorporation:</dt>
                    <dd>England and Wales</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Company Type:</dt>
                    <dd>Private Limited Company</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">VAT Number:</dt>
                    <dd>GB 123 4567 89</dd>
                  </div>
                </dl>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-emerald-800 mb-4 flex items-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Registered Office
                </h3>
                <div className="text-emerald-700 text-sm">
                  <p className="font-semibold mb-2">Official Address:</p>
                  <address className="not-italic">
                    TicketScoutie Ltd<br />
                    123 Football Lane<br />
                    London<br />
                    England<br />
                    SW1A 1AA<br />
                    United Kingdom
                  </address>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
              <h4 className="font-semibold text-purple-800 mb-2 flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                Business Contact Information
              </h4>
              <div className="grid md:grid-cols-3 gap-4 text-purple-700 text-sm">
                <div>
                  <p><strong>General Enquiries:</strong></p>
                  <p>info@ticketscoutie.com</p>
                  <p>+44 20 7123 4567</p>
                </div>
                <div>
                  <p><strong>Customer Support:</strong></p>
                  <p>support@ticketscoutie.com</p>
                  <p>+44 20 7123 4568</p>
                </div>
                <div>
                  <p><strong>Legal Matters:</strong></p>
                  <p>legal@ticketscoutie.com</p>
                  <p>+44 20 7123 4569</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-stone-100 p-2 rounded-lg mr-3">2</span>
              Regulatory Information
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              TicketScoutie operates under the jurisdiction of England and Wales and complies with applicable UK and EU regulations:
            </p>
            
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Data Protection Registration</h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• <strong>ICO Registration Number:</strong> ZA123456</li>
                  <li>• <strong>Data Controller:</strong> TicketScoutie Ltd</li>
                  <li>• <strong>DPO Contact:</strong> dpo@ticketscoutie.com</li>
                  <li>• <strong>Registration Renewal:</strong> Annual</li>
                </ul>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-2">Financial Services</h4>
                <ul className="text-emerald-700 text-sm space-y-1">
                  <li>• <strong>FCA Registration:</strong> Not applicable (payment facilitation only)</li>
                  <li>• <strong>Payment Processors:</strong> Stripe Inc (authorised)</li>
                  <li>• <strong>Financial Compliance:</strong> PCI DSS Level 1</li>
                  <li>• <strong>Anti-Money Laundering:</strong> MLR 2017 compliant</li>
                </ul>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                <h4 className="font-semibold text-purple-800 mb-2">Consumer Protection</h4>
                <ul className="text-purple-700 text-sm space-y-1">
                  <li>• <strong>Trading Standards:</strong> Compliant with CPRs 2008</li>
                  <li>• <strong>Distance Selling:</strong> Consumer Contracts Regulations 2013</li>
                  <li>• <strong>Digital Services:</strong> UK Digital Services Act 2023</li>
                  <li>• <strong>Accessibility:</strong> WCAG 2.1 AA compliant</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-stone-100 p-2 rounded-lg mr-3">3</span>
              Intellectual Property Notices
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              All intellectual property rights in our service, website, and content are owned by TicketScoutie Ltd or our licensors:
            </p>
            
            <div className="space-y-4">
              <div className="border border-grey-200 rounded-xl p-4">
                <h4 className="font-semibold text-grey-800 mb-2">Trademarks</h4>
                <ul className="text-grey-700 text-sm space-y-1">
                  <li>• <strong>TicketScoutie™</strong> - UK Trademark Application No. UK00003000000</li>
                  <li>• <strong>TicketScoutie Logo™</strong> - Registered in Classes 35, 41, 42</li>
                  <li>• <strong>Scout Your Tickets™</strong> - Pending UK Trademark Application</li>
                  <li>• All trademarks are the property of TicketScoutie Ltd</li>
                </ul>
              </div>
              
              <div className="border border-grey-200 rounded-xl p-4">
                <h4 className="font-semibold text-grey-800 mb-2">Copyright</h4>
                <ul className="text-grey-700 text-sm space-y-1">
                  <li>• © 2025 TicketScoutie Ltd. All rights reserved</li>
                  <li>• Website design, code, and content protected by copyright</li>
                  <li>• Database rights in compiled match and pricing data</li>
                  <li>• Third-party content used under licence or fair use</li>
                </ul>
              </div>
              
              <div className="border border-grey-200 rounded-xl p-4">
                <h4 className="font-semibold text-grey-800 mb-2">Third-Party Rights</h4>
                <ul className="text-grey-700 text-sm space-y-1">
                  <li>• Team names and logos are trademarks of respective clubs</li>
                  <li>• League names and marks are owned by respective organisations</li>
                  <li>• Venue names are trademarks of respective owners</li>
                  <li>• Used for informational purposes under fair use/fair dealing</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-stone-100 p-2 rounded-lg mr-3">4</span>
              Liability and Insurance
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              TicketScoutie maintains appropriate insurance coverage and liability protections:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Insurance Coverage</h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• <strong>Professional Indemnity:</strong> £5,000,000</li>
                  <li>• <strong>Public Liability:</strong> £2,000,000</li>
                  <li>• <strong>Cyber Liability:</strong> £10,000,000</li>
                  <li>• <strong>Directors & Officers:</strong> £1,000,000</li>
                  <li>• <strong>Employer's Liability:</strong> £10,000,000</li>
                </ul>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-2">Liability Limitations</h4>
                <ul className="text-emerald-700 text-sm space-y-1">
                  <li>• Maximum liability capped per Terms of Service</li>
                  <li>• Excluded damages as per contract terms</li>
                  <li>• Force majeure and third-party limitations</li>
                  <li>• Insurance coverage subject to policy terms</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-stone-100 p-2 rounded-lg mr-3">5</span>
              Dispute Resolution
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We are committed to resolving disputes fairly and efficiently through multiple channels:
            </p>
            
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <h4 className="font-semibold text-green-800 mb-2">Internal Dispute Resolution</h4>
                <ul className="text-green-700 text-sm space-y-1">
                  <li>• First contact: Customer support team</li>
                  <li>• Escalation: Customer relations manager</li>
                  <li>• Final internal: Directors' review</li>
                  <li>• Timeline: 20 business days maximum</li>
                </ul>
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <h4 className="font-semibold text-yellow-800 mb-2">Alternative Dispute Resolution</h4>
                <ul className="text-yellow-700 text-sm space-y-1">
                  <li>• <strong>Ombudsman:</strong> Financial Ombudsman Service (payment disputes)</li>
                  <li>• <strong>Mediation:</strong> Centre for Effective Dispute Resolution (CEDR)</li>
                  <li>• <strong>Arbitration:</strong> London Court of International Arbitration</li>
                  <li>• <strong>EU Platform:</strong> ec.europa.eu/consumers/odr (EU customers)</li>
                </ul>
              </div>
              
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <h4 className="font-semibold text-red-800 mb-2">Legal Proceedings</h4>
                <ul className="text-red-700 text-sm space-y-1">
                  <li>• <strong>Jurisdiction:</strong> England and Wales</li>
                  <li>• <strong>Applicable Law:</strong> English Law</li>
                  <li>• <strong>Court Location:</strong> London</li>
                  <li>• <strong>Small Claims:</strong> Up to £10,000 via County Court</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-stone-100 p-2 rounded-lg mr-3">6</span>
              Third-Party Relationships
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              Important notices regarding our relationships with third-party platforms and service providers:
            </p>
            
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Ticket Platform Relationships</h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• TicketScout is not affiliated with ticket platforms</li>
                  <li>• We do not represent or act as agents for platforms</li>
                  <li>• Platform terms of service apply to all transactions</li>
                  <li>• We monitor platforms but are not responsible for their operations</li>
                  <li>• Disputes regarding tickets must be resolved with platforms directly</li>
                </ul>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-semibold text-emerald-800 mb-2">Service Provider Dependencies</h4>
                <ul className="text-emerald-700 text-sm space-y-1">
                  <li>• Payment processing via Stripe Inc</li>
                  <li>• Cloud infrastructure via Amazon Web Services</li>
                  <li>• SMS services via Twilio Inc</li>
                  <li>• Email services via SendGrid (Twilio)</li>
                  <li>• Security and CDN via Cloudflare Inc</li>
                </ul>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                <h4 className="font-semibold text-purple-800 mb-2">Data Sharing and Processing</h4>
                <ul className="text-purple-700 text-sm space-y-1">
                  <li>• Service providers act as data processors under GDPR</li>
                  <li>• Data Processing Agreements in place with all processors</li>
                  <li>• Appropriate safeguards for international transfers</li>
                  <li>• Regular audits and compliance monitoring</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-stone-100 p-2 rounded-lg mr-3">7</span>
              Environmental and Social Responsibility
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              TicketScout is committed to operating responsibly and sustainably:
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <h4 className="font-semibold text-green-800 mb-2">Environmental Commitments</h4>
                <ul className="text-green-700 text-sm space-y-1">
                  <li>• Carbon-neutral hosting through renewable energy</li>
                  <li>• Paperless operations and digital-first approach</li>
                  <li>• Efficient algorithms to minimise computational waste</li>
                  <li>• Green technology partnerships</li>
                  <li>• Annual carbon footprint reporting</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Social Responsibility</h4>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• Fair ticket access promotion</li>
                  <li>• Anti-touting and scalping measures</li>
                  <li>• Accessibility compliance and support</li>
                  <li>• Responsible AI and automation practices</li>
                  <li>• Community football support initiatives</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-stone-100 p-2 rounded-lg mr-3">8</span>
              Legal Document Updates
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We regularly review and update our legal documentation to ensure continued compliance and clarity:
            </p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <h4 className="font-semibold text-blue-800 mb-2">Document Versions and Changes</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-blue-200">
                      <th className="text-left p-2 text-blue-800">Document</th>
                      <th className="text-left p-2 text-blue-800">Current Version</th>
                      <th className="text-left p-2 text-blue-800">Last Updated</th>
                      <th className="text-left p-2 text-blue-800">Next Review</th>
                    </tr>
                  </thead>
                  <tbody className="text-blue-700">
                    <tr className="border-b border-blue-100">
                      <td className="p-2">Terms of Service</td>
                      <td className="p-2">v2.1</td>
                      <td className="p-2">29 Sep 2025</td>
                      <td className="p-2">Mar 2026</td>
                    </tr>
                    <tr className="border-b border-blue-100">
                      <td className="p-2">Privacy Policy</td>
                      <td className="p-2">v3.0</td>
                      <td className="p-2">29 Sep 2025</td>
                      <td className="p-2">Mar 2026</td>
                    </tr>
                    <tr className="border-b border-blue-100">
                      <td className="p-2">Cookie Policy</td>
                      <td className="p-2">v1.5</td>
                      <td className="p-2">29 Sep 2025</td>
                      <td className="p-2">Sep 2026</td>
                    </tr>
                    <tr>
                      <td className="p-2">Data Processing Agreement</td>
                      <td className="p-2">v2.0</td>
                      <td className="p-2">29 Sep 2025</td>
                      <td className="p-2">Sep 2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-stone-100 p-2 rounded-lg mr-3">9</span>
              Contact Information for Legal Matters
            </h2>
            <div className="bg-stone-50 rounded-xl p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-stone-800 mb-3 flex items-center">
                    <Scale className="h-4 w-4 mr-2" />
                    Legal Department
                  </h4>
                  <div className="space-y-2 text-stone-700 text-sm">
                    <p><strong>General Legal:</strong> legal@ticketscout.com</p>
                    <p><strong>Compliance:</strong> compliance@ticketscout.com</p>
                    <p><strong>Intellectual Property:</strong> ip@ticketscout.com</p>
                    <p><strong>Disputes:</strong> disputes@ticketscout.com</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-stone-800 mb-3 flex items-center">
                    <Building className="h-4 w-4 mr-2" />
                    Service of Legal Documents
                  </h4>
                  <div className="space-y-1 text-stone-700 text-sm">
                    <p>Company Secretary</p>
                    <p>TicketScoutie Ltd</p>
                    <p>123 Football Lane</p>
                    <p>London, England</p>
                    <p>SW1A 1AA</p>
                    <p><strong>Email:</strong> legal@ticketscout.com</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Navigation */}
        <div className="mt-8 text-center">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/terms" className="text-stone-600 hover:text-stone-700 hover:underline">Terms of Service</Link>
            <Link to="/privacy" className="text-stone-600 hover:text-stone-700 hover:underline">Privacy Policy</Link>
            <Link to="/disclaimer" className="text-stone-600 hover:text-stone-700 hover:underline">Disclaimer</Link>
            <Link to="/gdpr" className="text-stone-600 hover:text-stone-700 hover:underline">GDPR Compliance</Link>
            <Link to="/data-processing" className="text-stone-600 hover:text-stone-700 hover:underline">Data Processing Agreement</Link>
            <Link to="/cookies" className="text-stone-600 hover:text-stone-700 hover:underline">Cookie Policy</Link>
            <Link to="/acceptable-use" className="text-stone-600 hover:text-stone-700 hover:underline">Acceptable Use Policy</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
