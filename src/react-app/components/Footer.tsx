import { memo } from 'react';
import { Link } from 'react-router';
import { Mail, Phone, MapPin, Shield, Globe, Heart, Twitter, Github, Linkedin, ExternalLink } from 'lucide-react';

export default memo(function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Product',
      links: [
        { name: 'Features', href: '/#features', external: false },
        { name: 'Pricing', href: '/pricing', external: false },
        { name: 'Dashboard', href: '/dashboard', external: false },
        { name: 'API Documentation', href: '/docs', external: false },
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Centre', href: '/help', external: false },
        { name: 'Contact Us', href: '/contact', external: false },
        { name: 'System Status', href: '/status', external: false },
        { name: 'Feedback', href: '/feedback', external: false },
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Terms of Service', href: '/terms', external: false },
        { name: 'Privacy Policy', href: '/privacy', external: false },
        { name: 'Cookie Policy', href: '/cookies', external: false },
        { name: 'GDPR Compliance', href: '/gdpr', external: false },
        { name: 'Disclaimer', href: '/disclaimer', external: false },
        { name: 'Data Processing Agreement', href: '/data-processing', external: false },
        { name: 'Acceptable Use Policy', href: '/acceptable-use', external: false },
        { name: 'Legal Notices', href: '/legal-notices', external: false },
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/about', external: false },
        { name: 'Careers', href: '/careers', external: false },
        { name: 'Press', href: '/press', external: false },
        { name: 'Partners', href: '/partners', external: false },
        { name: 'Investors', href: '/investors', external: false },
      ]
    }
  ];

  const socialLinks = [
    { 
      name: 'Twitter', 
      href: 'https://twitter.com/ticketscoutie', 
      icon: Twitter,
      description: 'Follow us on Twitter for latest updates'
    },
    { 
      name: 'LinkedIn', 
      href: 'https://linkedin.com/company/ticketscoutie', 
      icon: Linkedin,
      description: 'Connect with us on LinkedIn'
    },
    { 
      name: 'GitHub', 
      href: 'https://github.com/ticketscoutie', 
      icon: Github,
      description: 'View our open source projects'
    },
  ];

  const supportedPlatforms = [
    'Ticketmaster UK', 'UEFA.com', 'Official Club Sites', 'StubHub UK',
    'Viagogo', 'See Tickets', 'Eventim UK', 'Live Nation UK'
  ];

  const supportedLeagues = [
    'Premier League', 'Champions League', 'Europa League', 'FA Cup',
    'Carabao Cup', 'Championship', 'League One', 'League Two',
    'Scottish Premier', 'Bundesliga', 'La Liga', 'Serie A'
  ];

  return (
    <footer className="footer-enhanced text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-4">
              <div className="flex items-center mb-6">
                <img 
                  src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticket-scoutie-logo.png" 
                  alt="Ticket Scoutie Logo" 
                  className="h-10 w-10 object-contain mr-3 brightness-0 invert opacity-90"
                />
                <span className="text-2xl font-bold">Ticket Scoutie</span>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed text-sm lg:text-base">
                Your intelligent football ticket monitoring service. Never miss out on your favourite matches again with our smart alerts and automated purchasing features.
              </p>

              {/* Contact Information */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-300 group">
                  <Mail className="h-4 w-4 mr-3 text-emerald-400 flex-shrink-0" aria-hidden="true" />
                  <a 
                    href="mailto:hello@ticketscoutie.com" 
                    className="hover:text-white transition-colors focus:outline-none focus:underline focus:text-white text-sm"
                    aria-label="Send us an email"
                  >
                    hello@ticketscoutie.com
                  </a>
                </div>
                <div className="flex items-center text-gray-300">
                  <Phone className="h-4 w-4 mr-3 text-emerald-400 flex-shrink-0" aria-hidden="true" />
                  <a 
                    href="tel:+441234567890" 
                    className="hover:text-white transition-colors focus:outline-none focus:underline focus:text-white text-sm"
                    aria-label="Call us"
                  >
                    +44 (0) 123 456 7890
                  </a>
                </div>
                <div className="flex items-center text-gray-300">
                  <MapPin className="h-4 w-4 mr-3 text-emerald-400 flex-shrink-0" aria-hidden="true" />
                  <span className="text-sm">Manchester, United Kingdom</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-gray-900"
                      aria-label={social.description}
                      title={social.description}
                    >
                      <Icon className="h-5 w-5 group-hover:text-emerald-400 transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Footer Links */}
            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
              {footerSections.map((section) => (
                <div key={section.title} className="space-y-4">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    {section.title}
                  </h3>
                  <ul className="space-y-2" role="list">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        {link.external ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group text-gray-300 hover:text-white transition-colors text-sm hover:underline focus:outline-none focus:underline focus:text-white inline-flex items-center"
                          >
                            {link.name}
                            <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={link.href}
                            className="text-gray-300 hover:text-white transition-colors text-sm hover:underline focus:outline-none focus:underline focus:text-white"
                          >
                            {link.name}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Coverage Information */}
        <div className="border-t border-white/20 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Supported Platforms */}
            <div>
              <h4 className="text-lg font-semibold mb-6 flex items-center text-white">
                <Globe className="h-5 w-5 mr-2 text-emerald-400" aria-hidden="true" />
                Supported Platforms
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {supportedPlatforms.map((platform) => (
                  <div
                    key={platform}
                    className="text-sm text-gray-300 bg-white/10 px-4 py-3 rounded-lg hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/10 focus-within:ring-2 focus-within:ring-emerald-400"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{platform}</span>
                      <div className="w-2 h-2 bg-green-400 rounded-full" aria-label="Active" title="Platform actively monitored"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Supported Leagues */}
            <div>
              <h4 className="text-lg font-semibold mb-6 flex items-center text-white">
                <Shield className="h-5 w-5 mr-2 text-emerald-400" aria-hidden="true" />
                Monitored Leagues
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {supportedLeagues.slice(0, 8).map((league) => (
                  <div
                    key={league}
                    className="text-sm text-gray-300 bg-white/10 px-4 py-3 rounded-lg hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{league}</span>
                      <div className="w-2 h-2 bg-blue-400 rounded-full" aria-label="Monitored" title="League actively monitored"></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <p className="text-sm text-emerald-400 font-medium bg-emerald-400/10 px-3 py-2 rounded-lg border border-emerald-400/20">
                  +{supportedLeagues.length - 8} more leagues covered worldwide
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust & Security */}
        <div className="border-t border-white/20 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-6 lg:space-y-0">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
              <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10">
                <Shield className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                <span className="text-sm text-gray-300 font-medium">SSL Encrypted</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10">
                <Globe className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                <span className="text-sm text-gray-300 font-medium">GDPR Compliant</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10">
                <Heart className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                <span className="text-sm text-gray-300 font-medium">50k+ Happy Users</span>
              </div>
            </div>

            <div className="text-center lg:text-right">
              <p className="text-sm text-gray-300 font-medium">
                Trusted by football fans across the UK and Europe
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Professional monitoring since 2023
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col lg:flex-row items-center space-y-2 lg:space-y-0 lg:space-x-4">
              <p className="text-sm text-gray-300 font-medium">
                © {currentYear} Ticket Scoutie. All rights reserved.
              </p>
              <div className="hidden lg:block w-1 h-1 bg-gray-500 rounded-full"></div>
              <p className="text-sm text-gray-400 flex items-center">
                Made with <Heart className="h-4 w-4 inline text-red-400 mx-1" aria-hidden="true" /> for football fans worldwide
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/status" 
                className="flex items-center text-sm text-gray-300 hover:text-emerald-400 transition-colors focus:outline-none focus:underline focus:text-emerald-400"
              >
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" aria-hidden="true"></div>
                All Systems Operational
              </Link>
              
              <Link
                to="/status"
                className="flex items-center text-sm text-gray-300 hover:text-emerald-400 transition-colors focus:outline-none focus:underline focus:text-emerald-400"
              >
                Status Page
                <ExternalLink className="h-3 w-3 ml-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-white/20 py-6">
          <div className="text-center">
            <div className="max-w-5xl mx-auto">
              <h5 className="text-sm font-semibold text-gray-300 mb-3">Important Notice</h5>
              <p className="text-xs text-gray-400 leading-relaxed">
                Ticket Scoutie is an independent service and is not affiliated with any football clubs, leagues, or ticketing platforms. 
                We monitor publicly available ticket information to provide alerts and assistance to fans. 
                Always purchase tickets through official sources when possible. 
                Prices and availability are subject to change without notice. 
                We are not responsible for third-party ticket sales or transactions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});
