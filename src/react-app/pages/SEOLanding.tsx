import { usePageSEO } from '@/react-app/components/AdvancedSEO';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import { Shield, Target, Clock, Star, TrendingUp, Globe, Zap } from 'lucide-react';

interface SEOLandingProps {
  pageType: 'premier-league' | 'champions-league' | 'europa-league' | 'man-united' | 'liverpool' | 'arsenal' | 'chelsea' | 'man-city';
}

export default function SEOLanding({ pageType }: SEOLandingProps) {
  const landingData = {
    'premier-league': {
      title: 'Premier League Ticket Alerts - Never Miss Manchester United, Liverpool, Arsenal Matches',
      description: 'Get instant alerts for Premier League tickets. Track Manchester United, Liverpool, Arsenal, Chelsea, and Manchester City matches across all official platforms.',
      keywords: ['Premier League tickets', 'Manchester United tickets', 'Liverpool tickets', 'Arsenal tickets', 'Chelsea tickets', 'Manchester City tickets', 'EPL ticket alerts'],
      h1: 'Premier League Ticket Monitoring',
      subtitle: 'Track tickets for all 20 Premier League clubs with instant alerts',
      features: [
        'Real-time monitoring of all 20 Premier League clubs',
        'Official ticket sources including club stores and Ticketmaster',
        'Price tracking across multiple platforms',
        'Instant alerts for high-demand matches'
      ]
    },
    'champions-league': {
      title: 'Champions League Ticket Alerts - UEFA Official & Club Store Monitoring',
      description: 'Monitor Champions League tickets from UEFA\'s official portal and club stores. Get alerts for knockout rounds, finals, and group stage matches.',
      keywords: ['Champions League tickets', 'UEFA tickets', 'Champions League final tickets', 'European football tickets', 'UCL ticket alerts'],
      h1: 'Champions League Ticket Tracking',
      subtitle: 'Monitor UEFA\'s official portal and participating club stores',
      features: [
        'UEFA official ticket portal monitoring',
        'All participating club stores tracked',
        'Priority alerts for knockout rounds and finals',
        'Multi-language support for European clubs'
      ]
    },
    'europa-league': {
      title: 'Europa League Ticket Monitoring - UEFA & Club Store Alerts',
      description: 'Track Europa League tickets from UEFA and club official stores. Get notified when tickets become available for matches and finals.',
      keywords: ['Europa League tickets', 'UEFA Europa League', 'European football tickets', 'UEL ticket alerts'],
      h1: 'Europa League Ticket Alerts',
      subtitle: 'Complete coverage of Europa League matches and tournaments',
      features: [
        'UEFA Europa League official monitoring',
        'Participating club store integration',
        'Final and semi-final priority tracking',
        'Away ticket availability alerts'
      ]
    },
    'man-united': {
      title: 'Manchester United Ticket Alerts - Old Trafford Match Monitoring',
      description: 'Never miss Manchester United tickets at Old Trafford. Monitor official MUFC store, season ticket exchanges, and authorised resellers.',
      keywords: ['Manchester United tickets', 'Old Trafford tickets', 'MUFC tickets', 'Man United season tickets', 'United ticket exchange'],
      h1: 'Manchester United Ticket Monitoring',
      subtitle: 'Old Trafford home matches, away tickets, and cup competitions',
      features: [
        'Official MUFC store monitoring',
        'Season ticket exchange tracking',
        'Away match ticket alerts',
        'Cup competition priority alerts'
      ]
    },
    'liverpool': {
      title: 'Liverpool FC Ticket Alerts - Anfield Match Monitoring',
      description: 'Track Liverpool FC tickets at Anfield and away matches. Monitor official LFC store, member sales, and season ticket exchanges.',
      keywords: ['Liverpool tickets', 'Anfield tickets', 'LFC tickets', 'Liverpool FC official store', 'Liverpool season tickets'],
      h1: 'Liverpool FC Ticket Tracking',
      subtitle: 'Anfield home matches and away ticket monitoring',
      features: [
        'Official Liverpool FC store integration',
        'Member exclusive sale alerts',
        'Away ticket ballot notifications',
        'Champions League priority tracking'
      ]
    },
    'arsenal': {
      title: 'Arsenal Ticket Alerts - Emirates Stadium Match Monitoring',
      description: 'Monitor Arsenal tickets at Emirates Stadium. Track official Arsenal store, red membership sales, and season ticket exchanges.',
      keywords: ['Arsenal tickets', 'Emirates Stadium tickets', 'Arsenal official store', 'Red membership tickets', 'AFC ticket exchange'],
      h1: 'Arsenal FC Ticket Monitoring',
      subtitle: 'Emirates Stadium matches and away ticket alerts',
      features: [
        'Official Arsenal store monitoring',
        'Red Membership exclusive alerts',
        'Season ticket exchange tracking',
        'Cup match priority notifications'
      ]
    },
    'chelsea': {
      title: 'Chelsea FC Ticket Alerts - Stamford Bridge Match Monitoring',
      description: 'Track Chelsea FC tickets at Stamford Bridge. Monitor official Chelsea store, season ticket holder exchanges, and member sales.',
      keywords: ['Chelsea tickets', 'Stamford Bridge tickets', 'Chelsea FC official', 'CFC season tickets', 'Chelsea ticket exchange'],
      h1: 'Chelsea FC Ticket Tracking',
      subtitle: 'Stamford Bridge home matches and away ticket monitoring',
      features: [
        'Official Chelsea FC store integration',
        'Season ticket holder exchange alerts',
        'Member priority sale notifications',
        'European competition tracking'
      ]
    },
    'man-city': {
      title: 'Manchester City Ticket Alerts - Etihad Stadium Monitoring',
      description: 'Monitor Manchester City tickets at Etihad Stadium. Track official MCFC store, Cityzen membership sales, and ticket exchanges.',
      keywords: ['Manchester City tickets', 'Etihad Stadium tickets', 'MCFC tickets', 'Cityzen membership', 'Man City season tickets'],
      h1: 'Manchester City Ticket Monitoring',
      subtitle: 'Etihad Stadium matches and away ticket alerts',
      features: [
        'Official Manchester City store tracking',
        'Cityzen membership exclusive alerts',
        'Season ticket exchange monitoring',
        'Champions League match priorities'
      ]
    }
  };

  const pageData = landingData[pageType];
  const canonicalUrl = `https://ticketscoutie.mocha.app/${pageType}-tickets`;

  usePageSEO({
    title: pageData.title,
    description: pageData.description,
    keywords: pageData.keywords,
    canonicalUrl,
    ogImage: 'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png',
    structuredData: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": pageData.title,
      "description": pageData.description,
      "url": canonicalUrl,
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://ticketscoutie.mocha.app/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": pageData.h1,
            "item": canonicalUrl
          }
        ]
      },
      "mainEntity": {
        "@type": "Service",
        "name": `${pageData.h1} Service`,
        "description": pageData.description,
        "provider": {
          "@type": "Organization",
          "name": "TicketScoutie"
        },
        "offers": {
          "@type": "Offer",
          "category": "Sports Ticket Monitoring",
          "priceCurrency": "GBP"
        }
      }
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            {pageData.h1}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto">
            {pageData.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="btn-primary text-lg px-8 py-4">
              Start Monitoring Now
            </button>
            <button className="btn-secondary text-lg px-8 py-4">
              View Coverage
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Official Sources</h3>
            <p className="text-gray-600">Monitor verified ticket platforms and official club stores only</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Target className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Instant Alerts</h3>
            <p className="text-gray-600">Get notified within 30-60 seconds of tickets becoming available</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Price Tracking</h3>
            <p className="text-gray-600">Monitor price changes and get alerts when tickets drop</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Zap className="h-8 w-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Automation</h3>
            <p className="text-gray-600">Automated monitoring so you never miss a ticket release</p>
          </div>
        </div>

        {/* Key Features */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            What We Monitor
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Globe className="h-6 w-6 text-emerald-600 mr-3" />
                Coverage Details
              </h3>
              <ul className="space-y-3">
                {pageData.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Star className="h-5 w-5 text-emerald-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Clock className="h-6 w-6 text-blue-600 mr-3" />
                How It Works
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-emerald-100 text-emerald-600 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm mr-3 mt-0.5">1</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Set Your Preferences</h4>
                    <p className="text-gray-600 text-sm">Choose your teams and match types</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm mr-3 mt-0.5">2</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Automated Monitoring</h4>
                    <p className="text-gray-600 text-sm">We scan official sources 24/7</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-purple-100 text-purple-600 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm mr-3 mt-0.5">3</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Instant Notifications</h4>
                    <p className="text-gray-600 text-sm">Get alerted the moment tickets are available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl text-white p-8 mb-16">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black mb-2">50k+</div>
              <div className="text-emerald-100">Satisfied Users</div>
            </div>
            <div>
              <div className="text-4xl font-black mb-2">16+</div>
              <div className="text-emerald-100">Platforms Monitored</div>
            </div>
            <div>
              <div className="text-4xl font-black mb-2">99.9%</div>
              <div className="text-emerald-100">Uptime Guarantee</div>
            </div>
            <div>
              <div className="text-4xl font-black mb-2">30s</div>
              <div className="text-emerald-100">Average Alert Speed</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Start Monitoring Today
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of fans who never miss their team's matches. 
            Start your free trial and get instant alerts when tickets become available.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="btn-primary text-lg px-8 py-4 w-full sm:w-auto">
              Start Free Trial
            </button>
            <button className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto">
              View Pricing Plans
            </button>
          </div>
          
          <p className="text-sm text-gray-500 mt-4">
            No credit card required • Cancel anytime • 7-day free trial
          </p>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
