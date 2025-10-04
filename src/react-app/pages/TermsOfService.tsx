import { Link } from 'react-router';
import { ArrowLeft, FileText, AlertTriangle } from 'lucide-react';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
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
              <div className="bg-gradient-to-r from-blue-100 to-emerald-100 p-3 rounded-xl mr-4">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                  Terms of Service
                </h1>
                <p className="text-grey-600 text-sm">Last updated: 29 September 2025</p>
              </div>
            </div>
          </div>
          
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start">
            <AlertTriangle className="h-5 w-5 text-amber-600 mr-3 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-800">
              <p className="font-semibold mb-1">Important Notice</p>
              <p>By using TicketScout, you agree to these terms in their entirety. Please read carefully as they contain important information about your rights and obligations.</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 p-8 prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">1</span>
              Agreement to Terms
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              These Terms of Service ("Terms") constitute a legally binding agreement between you and TicketScoutie ("we," "us," "our") 
              regarding your use of the TicketScoutie platform, including our website, mobile applications, and related services (collectively, the "Service").
            </p>
            <p className="text-grey-700 leading-relaxed">
              By accessing or using our Service, you acknowledge that you have read, understood, and agree to be bound by these Terms. 
              If you do not agree to these Terms, you must not access or use our Service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">2</span>
              Description of Service
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              TicketScoutie is a football ticket monitoring and alert service that:
            </p>
            <ul className="list-disc pl-6 text-grey-700 space-y-2 mb-4">
              <li>Monitors ticket availability across official platforms</li>
              <li>Provides price tracking and availability alerts</li>
              <li>Offers automated registration and purchasing services (Pro/Premium plans)</li>
              <li>Aggregates match information from public sources</li>
              <li>Sends notifications about ticket releases and price changes</li>
            </ul>
            <p className="text-grey-700 leading-relaxed">
              We do not sell tickets directly. We provide information and automated services to help you purchase tickets from official platforms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">3</span>
              User Responsibilities and Compliance
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              You agree to use our Service responsibly and in compliance with all applicable laws. Specifically, you must:
            </p>
            <ul className="list-disc pl-6 text-grey-700 space-y-2 mb-4">
              <li>Provide accurate and current information when creating your account</li>
              <li>Comply with the terms of service of ticket platforms when purchasing tickets</li>
              <li>Use tickets purchased through our Service for personal use only, not for resale</li>
              <li>Not attempt to circumvent or manipulate our monitoring systems</li>
              <li>Respect rate limits and not overload ticket platform systems</li>
              <li>Maintain the confidentiality of your account credentials</li>
            </ul>
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-red-800 font-semibold mb-2">Important Compliance Notice:</p>
              <p className="text-red-700 text-sm">
                You acknowledge that ticket platforms may have terms of service that restrict automated access. 
                While we operate within legal boundaries, using our Service may result in account restrictions 
                on certain platforms. Use our Service at your own risk and discretion.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">4</span>
              Automated Services and Liability
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              For Pro and Premium subscribers, we offer automated registration and purchasing services. You understand and agree that:
            </p>
            <ul className="list-disc pl-6 text-grey-700 space-y-2 mb-4">
              <li>Automated purchases are made using your provided payment information and preferences</li>
              <li>We are not liable for failed purchases, incorrect tickets, or platform restrictions</li>
              <li>You are responsible for all charges incurred through automated purchases</li>
              <li>We will attempt to contact you before making purchases when possible</li>
              <li>Refunds must be sought directly from the ticket platform, not from TicketScout</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">5</span>
              Data and Privacy
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              We collect and process your data in accordance with our Privacy Policy and GDPR compliance framework. Key points include:
            </p>
            <ul className="list-disc pl-6 text-grey-700 space-y-2">
              <li>We collect personal information necessary to provide our services</li>
              <li>Payment information is securely processed and not stored by us</li>
              <li>Match and pricing data is aggregated from public sources</li>
              <li>You have rights to access, modify, and delete your personal data</li>
              <li>We implement appropriate security measures to protect your data</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">6</span>
              Limitation of Liability
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              To the maximum extent permitted by law, TicketScoutie shall not be liable for:
            </p>
            <ul className="list-disc pl-6 text-grey-700 space-y-2 mb-4">
              <li>Any indirect, incidental, special, or consequential damages</li>
              <li>Loss of profits, data, or business opportunities</li>
              <li>Failed ticket purchases or unavailable matches</li>
              <li>Actions taken by third-party ticket platforms</li>
              <li>Service interruptions or technical difficulties</li>
            </ul>
            <p className="text-grey-700 leading-relaxed">
              Our total liability shall not exceed the amount you paid for our Service in the 12 months preceding the claim.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">7</span>
              Subscription and Billing
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              Subscription terms and billing policies:
            </p>
            <ul className="list-disc pl-6 text-grey-700 space-y-2">
              <li>Subscriptions automatically renew unless cancelled</li>
              <li>Free trials convert to paid subscriptions unless cancelled</li>
              <li>Billing occurs monthly or annually based on your plan</li>
              <li>Cancellations take effect at the end of the current billing period</li>
              <li>Refunds are provided at our discretion and within 14 days of purchase</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">8</span>
              Termination
            </h2>
            <p className="text-grey-700 leading-relaxed">
              We may terminate or suspend your account immediately if you violate these Terms, engage in fraudulent activity, 
              or use our Service in a manner that could harm us or other users. Upon termination, your right to use the Service 
              ceases immediately, and we may delete your account and data.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">9</span>
              Changes to Terms
            </h2>
            <p className="text-grey-700 leading-relaxed">
              We reserve the right to modify these Terms at any time. We will notify users of material changes via email 
              or through our Service. Continued use of the Service after changes constitutes acceptance of the new Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">10</span>
              Governing Law
            </h2>
            <p className="text-grey-700 leading-relaxed">
              These Terms are governed by the laws of England and Wales. Any disputes shall be resolved in the courts 
              of England and Wales. If any provision of these Terms is found unenforceable, the remaining provisions 
              shall continue in full force.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-grey-900 mb-4 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">11</span>
              Contact Information
            </h2>
            <p className="text-grey-700 leading-relaxed mb-4">
              If you have questions about these Terms, please contact us:
            </p>
            <div className="bg-grey-50 rounded-xl p-4">
              <p className="text-grey-700"><strong>Email:</strong> legal@ticketscoutie.com</p>
              <p className="text-grey-700"><strong>Address:</strong> TicketScoutie Ltd, 123 Football Lane, London, England, SW1A 1AA</p>
              <p className="text-grey-700"><strong>Phone:</strong> +44 20 7123 4567</p>
            </div>
          </section>
        </div>

        {/* Footer Navigation */}
        <div className="mt-8 text-center">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/privacy" className="text-blue-600 hover:text-blue-700 hover:underline">Privacy Policy</Link>
            <Link to="/disclaimer" className="text-blue-600 hover:text-blue-700 hover:underline">Disclaimer</Link>
            <Link to="/gdpr" className="text-blue-600 hover:text-blue-700 hover:underline">GDPR Compliance</Link>
            <Link to="/data-processing" className="text-blue-600 hover:text-blue-700 hover:underline">Data Processing Agreement</Link>
            <Link to="/cookies" className="text-blue-600 hover:text-blue-700 hover:underline">Cookie Policy</Link>
            <Link to="/acceptable-use" className="text-blue-600 hover:text-blue-700 hover:underline">Acceptable Use Policy</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
