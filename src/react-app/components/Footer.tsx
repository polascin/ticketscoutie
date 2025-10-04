import { Link } from 'react-router';
import { Mail, Phone, MapPin, Shield, Globe, Heart, ExternalLink, Twitter, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Product',
      links: [
        { name: 'Features', href: '/#features' },
        { name: 'Pricing', href: '/pricing' },
        { name: 'Dashboard', href: '/dashboard' },
        { name: 'API Documentation', href: '/docs' },
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Centre', href: '/help' },
        { name: 'Contact Us', href: '/contact' },
        { name: 'System Status', href: '/status' },
        { name: 'Feedback', href: '/feedback' },
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Cookie Policy', href: '/cookies' },
        { name: 'GDPR Compliance', href: '/gdpr' },
        { name: 'Disclaimer', href: '/disclaimer' },
        { name: 'Data Processing Agreement', href: '/data-processing' },
        { name: 'Acceptable Use Policy', href: '/acceptable-use' },
        { name: 'Legal Notices', href: '/legal-notices' },
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Careers', href: '/careers' },
        { name: 'Press', href: '/press' },
        { name: 'Partners', href: '/partners' },
        { name: 'Investors', href: '/investors' },
      ]
    }
  ];

  const socialLinks = [
    { name: 'Twitter', href: 'https://twitter.com/ticketscoutie', icon: Twitter },
    { name: 'LinkedIn', href: 'https://linkedin.com/company/ticketscoutie', icon: Linkedin },
    { name: 'GitHub', href: 'https://github.com/ticketscoutie', icon: Github },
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
    <footer className="footer-enhanced text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-4">
              <div className="flex items-center mb-6">
                <img 
                  src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png" 
                  alt="TicketScoutie Logo" 
                  className="h-10 w-10 object-contain mr-3 brightness-0 invert opacity-90"
                />
                <span className="text-2xl font-bold">TicketScoutie</span>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Your intelligent football ticket monitoring service. Never miss out on your favourite matches again with our smart alerts and automated purchasing features.
              </p>

              {/* Contact Information */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-300">
                  <Mail className="h-4 w-4 mr-3 text-emerald-400" />
                  <a href="mailto:hello@ticketscoutie.com" className="hover:text-white transition-colours">
                    hello@ticketscoutie.com
                  </a>
                </div>
                <div className="flex items-center text-gray-300">
                  <Phone className="h-4 w-4 mr-3 text-emerald-400" />
                  <a href="tel:+441234567890" className="hover:text-white transition-colours">
                    +44 (0) 123 456 7890
                  </a>
                </div>
                <div className="flex items-center text-gray-300">
                  <MapPin className="h-4 w-4 mr-3 text-emerald-400" />
                  <span>Manchester, United Kingdom</span>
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
                      className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-all duration-200 hover:scale-105"
                      aria-label={`Follow us on ${social.name}`}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Footer Links */}
            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
              {footerSections.map((section) => (
                <div key={section.title}>
                  <h3 className="text-lg font-semibold mb-4 text-white">
                    {section.title}
                  </h3>
                  <ul className="space-y-2">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <Link
                          to={link.href}
                          className="text-gray-300 hover:text-white transition-colours text-sm hover:underline"
                        >
                          {link.name}
                        </Link>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Supported Platforms */}
            <div>
              <h4 className="text-lg font-semibold mb-4 flex items-center text-white">
                <Globe className="h-5 w-5 mr-2 text-emerald-400" />
                Supported Platforms
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {supportedPlatforms.map((platform) => (
                  <div
                    key={platform}
                    className="text-sm text-gray-300 bg-white/10 px-3 py-2 rounded-lg hover:bg-white/20 transition-colors"
                  >
                    {platform}
                  </div>
                ))}
              </div>
            </div>

            {/* Supported Leagues */}
            <div>
              <h4 className="text-lg font-semibold mb-4 flex items-center text-white">
                <Shield className="h-5 w-5 mr-2 text-emerald-400" />
                Monitored Leagues
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {supportedLeagues.slice(0, 8).map((league) => (
                  <div
                    key={league}
                    className="text-sm text-gray-300 bg-white/10 px-3 py-2 rounded-lg hover:bg-white/20 transition-colors"
                  >
                    {league}
                  </div>
                ))}
              </div>
              <div className="mt-3">
                <span className="text-sm text-emerald-400 font-medium">
                  +{supportedLeagues.length - 8} more leagues covered
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust & Security */}
        <div className="border-t border-white/20 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-emerald-400" />
                <span className="text-sm text-gray-300">SSL Encrypted</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="h-5 w-5 text-emerald-400" />
                <span className="text-sm text-gray-300">GDPR Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="h-5 w-5 text-emerald-400" />
                <span className="text-sm text-gray-300">50k+ Happy Users</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-300">
                Trusted by football fans across the UK and Europe
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
              <p className="text-sm text-gray-300">
                © {currentYear} TicketScoutie. All rights reserved.
              </p>
              <div className="hidden md:block w-1 h-1 bg-gray-500 rounded-full"></div>
              <p className="text-sm text-gray-400">
                Made with <Heart className="h-4 w-4 inline text-red-400" /> for football fans worldwide
              </p>
            </div>

            <div className="flex items-center space-x-4">
              <Link 
                to="/status" 
                className="flex items-center text-sm text-gray-300 hover:text-emerald-400 transition-colours"
              >
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                All Systems Operational
              </Link>
              
              <a
                href="https://status.ticketscoutie.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-sm text-gray-300 hover:text-emerald-400 transition-colours"
              >
                Status Page
                <ExternalLink className="h-3 w-3 ml-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-white/20 py-4">
          <div className="text-center">
            <p className="text-xs text-gray-400 leading-relaxed max-w-4xl mx-auto">
              TicketScoutie is an independent service and is not affiliated with any football clubs, leagues, or ticketing platforms. 
              We monitor publicly available ticket information to provide alerts and assistance to fans. 
              Always purchase tickets through official sources when possible. 
              Prices and availability are subject to change without notice.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
