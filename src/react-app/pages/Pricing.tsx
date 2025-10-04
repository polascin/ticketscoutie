import { useState } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import PayPalPaymentForm from '@/react-app/components/PayPalPaymentForm';
import SEOHead, { Breadcrumbs } from '@/react-app/components/SEOHead';
import { usePageSEO } from '@/react-app/components/EnhancedSEO';
import { 
  Check, 
  Star, 
  Bell, 
  TrendingUp, 
  Smartphone, 
  BarChart3, 
  Shield, 
  Zap,
  Crown,
  Users
} from 'lucide-react';

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  icon: typeof Star;
  popular?: boolean;
  gradient: string;
  buttonText: string;
  buttonStyle: string;
}

export default function Pricing() {
  const { user } = useAuth();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [showPayPalPayment, setShowPayPalPayment] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<{
    name: 'basic' | 'pro' | 'premium';
    amount: number;
  } | null>(null);

  // Enhanced SEO for pricing page
  usePageSEO({
    title: 'TicketScoutie Pricing - Plans from £9.99/month',
    description: 'Football ticket monitoring plans from £9.99/month. Basic alerts, Pro automation, Premium agent features. Free trials available.',
    keywords: [
      'football ticket monitoring pricing', 'ticket alert subscription', 'automated ticket purchase plans',
      'Premier League ticket alerts cost', 'football ticket service pricing', 'ticket monitoring subscription',
      'professional ticket agent plans', 'football ticket automation pricing'
    ],
    canonicalUrl: 'https://ticketscoutie.org/pricing',
    ogImage: 'https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png',
    robots: 'index, follow, max-image-preview:large'
  });

  const getPlanAmount = (planName: string) => {
    const amounts = {
      'Basic': billingCycle === 'monthly' ? 9.99 : 99.99,
      'Pro': billingCycle === 'monthly' ? 39.99 : 399.99,
      'Premium': billingCycle === 'monthly' ? 199.99 : 1999.99
    };
    return amounts[planName as keyof typeof amounts];
  };

  const handlePlanSelect = (planName: 'Basic' | 'Pro' | 'Premium') => {
    if (!user) {
      // Redirect to login if not authenticated
      window.location.href = '/login';
      return;
    }

    if (planName === 'Premium') {
      // Premium is for agents only - redirect to registration
      window.location.href = '/register';
      return;
    }

    setSelectedPlan({
      name: planName.toLowerCase() as 'basic' | 'pro' | 'premium',
      amount: getPlanAmount(planName)
    });
    setShowPayPalPayment(true);
  };

  const handlePaymentSuccess = () => {
    setShowPayPalPayment(false);
    setSelectedPlan(null);
    // Redirect will be handled by the success page
    window.location.href = '/payment/success';
  };

  const handlePaymentCancel = () => {
    setShowPayPalPayment(false);
    setSelectedPlan(null);
  };

  const tiers: PricingTier[] = [
    {
      name: 'Basic',
      price: billingCycle === 'monthly' ? '£9.99' : '£99.99',
      period: billingCycle === 'monthly' ? '/month' : '/year',
      description: 'Perfect for casual fans tracking their favourite team',
      features: [
        '1 week free trial',
        '3 match alerts per month',
        'Basic email notifications',
        'Access to upcoming fixtures',
        'Standard ticket availability alerts',
        'Community support'
      ],
      icon: Bell,
      gradient: 'from-slate-500 to-slate-600',
      buttonText: 'Start 1-Week Free Trial',
      buttonStyle: 'bg-slate-600 hover:bg-slate-700 text-white'
    },
    {
      name: 'Pro',
      price: billingCycle === 'monthly' ? '£39.99' : '£399.99',
      period: billingCycle === 'monthly' ? '/month' : '/year',
      description: 'Ideal for dedicated supporters following multiple teams',
      features: [
        '1 week free trial',
        'Unlimited match alerts',
        'SMS + email notifications', 
        'Price tracking for tickets',
        'High-demand match notifications',
        'Auto account registration on all platforms',
        'Automated ticket purchasing',
        'Mobile app access',
        'Priority customer support',
        '48-hour advance notifications'
      ],
      icon: Zap,
      popular: true,
      gradient: 'from-emerald-500 to-teal-600',
      buttonText: 'Start 1-Week Free Trial',
      buttonStyle: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white'
    },
    {
      name: 'Premium',
      price: billingCycle === 'monthly' ? '£199.99' : '£1,999.99',
      period: billingCycle === 'monthly' ? '/month' : '/year',
      description: 'For professional agents managing multiple clients',
      features: [
        'Everything in Pro',
        'Advanced analytics dashboard',
        'Multiple user accounts',
        'Custom alert preferences',
        'Multiple client account management',
        'API access for integrations',
        'Dedicated account manager',
        'White-label options',
        'Historical price data',
        'Advanced reporting dashboard'
      ],
      icon: Crown,
      gradient: 'from-purple-500 to-pink-600',
      buttonText: 'Agent Registration Required',
      buttonStyle: 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white'
    }
  ];

  const features = [
    {
      icon: Bell,
      title: 'Smart Alerts',
      description: 'Get notified instantly when tickets become available for your favourite matches'
    },
    {
      icon: TrendingUp,
      title: 'Price Tracking',
      description: 'Monitor ticket prices and get alerts when they drop to your desired range'
    },
    {
      icon: Smartphone,
      title: 'Mobile Ready',
      description: 'Access all features on the go with our mobile-optimised experience'
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Track your ticket purchasing patterns and discover the best deals'
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Your data is protected with enterprise-grade security and 99.9% uptime'
    },
    {
      icon: Users,
      title: 'Team Management',
      description: 'Manage alerts for multiple teams and share with family or colleagues'
    }
  ];

  const faqs = [
    {
      question: 'How do the alerts work?',
      answer: 'Our system monitors official ticket platforms and partner sites 24/7. When tickets become available or prices change, we send instant notifications via your preferred method.'
    },
    {
      question: 'Can I change or cancel my subscription?',
      answer: 'Yes, you can upgrade, downgrade, or cancel your subscription at any time. Changes take effect at your next billing cycle.'
    },
    {
      question: 'Do you cover all UK and European leagues?',
      answer: 'We cover Premier League, Championship, League One, League Two, Champions League, Europa League, and major European leagues including La Liga, Serie A, and Bundesliga.'
    },
    {
      question: 'Is there a free trial for paid plans?',
      answer: 'Yes, all our plans come with a 1-week free trial, and Premium plans include a 14-day free trial. No credit card required to start.'
    },
    {
      question: 'How accurate are the price predictions?',
      answer: 'Our price tracking uses historical data and machine learning to predict trends with 85%+ accuracy, helping you make informed purchasing decisions.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit and debit cards, Apple Pay, and Google Pay for instant online payments. For enterprise accounts, we also offer invoice billing - contact our billing team for details.'
    },
    {
      question: 'Is my payment information secure?',
      answer: 'Yes, we use Stripe for payment processing, which is PCI DSS compliant and meets the highest security standards. Your card details are encrypted and never stored on our servers.'
    }
  ];

  const pricingStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "TicketScoutie Pricing Plans - Football Ticket Monitoring",
    "description": "Choose the perfect plan for football ticket monitoring. Basic, Pro, and Premium plans with intelligent alerts, automated purchasing, and price tracking.",
    "url": "https://ticketscoutie.org/pricing",
    "mainEntity": {
      "@type": "Product",
      "name": "TicketScoutie Subscription Plans",
      "description": "Professional football ticket monitoring and automated purchasing service",
      "offers": [
        {
          "@type": "Offer",
          "name": "Basic Plan",
          "description": "3 match alerts per month with email notifications and 1-week free trial",
          "price": billingCycle === 'monthly' ? "9.99" : "99.99",
          "priceCurrency": "GBP",
          "priceValidUntil": "2025-12-31",
          "availability": "https://schema.org/InStock",
          "seller": {
            "@type": "Organization",
            "name": "TicketScoutie"
          }
        },
        {
          "@type": "Offer",
          "name": "Pro Plan",
          "description": "Unlimited alerts, SMS notifications, automated purchasing with 1-week free trial",
          "price": billingCycle === 'monthly' ? "39.99" : "399.99",
          "priceCurrency": "GBP",
          "priceValidUntil": "2025-12-31",
          "availability": "https://schema.org/InStock",
          "seller": {
            "@type": "Organization",
            "name": "TicketScout"
          }
        },
        {
          "@type": "Offer",
          "name": "Premium Plan",
          "description": "Professional agent features with multi-client management and advanced analytics",
          "price": billingCycle === 'monthly' ? "199.99" : "1999.99",
          "priceCurrency": "GBP",
          "priceValidUntil": "2025-12-31",
          "availability": "https://schema.org/InStock",
          "seller": {
            "@type": "Organization",
            "name": "TicketScout"
          }
        }
      ]
    },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://ticketscoutie.org/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Pricing",
          "item": "https://ticketscoutie.org/pricing"
        }
      ]
    }
  };

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Pricing', url: '/pricing' }
  ];

  return (
    <div className="min-h-screen">
      <SEOHead
        title="TicketScoutie Pricing - Plans from £9.99/month"
        description="Football ticket monitoring plans from £9.99/month. Basic alerts, Pro automation, Premium agent features. Free trials available."
        keywords={[
          'football ticket monitoring pricing', 'ticket alert subscription', 'automated ticket purchase plans',
          'Premier League ticket alerts cost', 'football ticket service pricing', 'ticket monitoring subscription',
          'professional ticket agent plans', 'football ticket automation pricing'
        ]}
        canonicalUrl="https://ticketscoutie.org/pricing"
        structuredData={pricingStructuredData}
      />
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumbs */}
        <div className="mb-8">
          <Breadcrumbs items={breadcrumbItems} />
        </div>

        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Choose Your Perfect Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            Never miss a match again. Get instant alerts when tickets become available 
            and track prices to secure the best deals for your favourite teams.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-2xl mx-auto mb-8">
            <p className="text-sm text-blue-700">
              <strong>Customer Plans:</strong> Basic & Pro plans for individual supporters  |  
              <strong>Agent Plan:</strong> Premium plan for professional agents managing multiple clients
            </p>
          </div>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center mb-12">
            <div className="bg-white p-1 rounded-lg shadow-sm border border-gray-200">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 text-sm font-medium rounded-md transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-emerald-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-2 text-sm font-medium rounded-md transition-colors relative ${
                  billingCycle === 'yearly'
                    ? 'bg-emerald-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Yearly
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  Save 17%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {tiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.name}
                className={`relative card-hover rounded-3xl p-8 ${
                  tier.popular ? 'ring-2 ring-emerald-400/30 scale-105' : ''
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="glass-emerald text-emerald-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <div className={`w-16 h-16 bg-gradient-to-r ${tier.gradient} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                  <p className="text-gray-600 mb-4">{tier.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                    <span className="text-gray-600 ml-1">{tier.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePlanSelect(tier.name as 'Basic' | 'Pro' | 'Premium')}
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${tier.buttonStyle}`}
                >
                  {tier.buttonText}
                </button>
              </div>
            );
          })}
        </div>

        {/* Payment Methods Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Payment Method
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer secure PayPal payments for all subscription plans. Simple, trusted, and reliable.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {/* PayPal Payment */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">PP</span>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">PayPal Payments</h3>
                <p className="text-gray-600">Secure, instant payments with PayPal</p>
              </div>
              
              <ul className="space-y-3 mb-6 text-left max-w-md mx-auto">
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">PayPal account or PayPal Credit</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Bank accounts and debit cards</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Instant activation</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Buyer protection included</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-emerald-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">256-bit SSL encryption</span>
                </li>
              </ul>

              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-800 font-semibold">Trusted Worldwide</p>
                <p className="text-sm text-blue-700">Over 400 million active users trust PayPal for secure online payments</p>
              </div>
            </div>

            {/* Alternative Payment Notice */}
            <div className="mt-8 bg-gray-50 rounded-lg p-6 text-center">
              <h4 className="font-semibold text-gray-800 mb-2">Need Alternative Payment Options?</h4>
              <p className="text-gray-600 text-sm mb-3">
                For enterprise billing, purchase orders, or other payment arrangements, please contact our billing team.
              </p>
              <div className="text-sm text-gray-600">
                <p><strong>Email:</strong> billing@ticketscoutie.com</p>
                <p><strong>Phone:</strong> +44 20 7123 4567</p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Everything You Need to Never Miss a Match
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive platform provides all the tools you need to stay ahead 
              of ticket releases and secure the best seats for your favourite matches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card-hover rounded-2xl p-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center mb-4 shadow-lg">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our pricing and features
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="glass-card rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="glass-gradient-emerald rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            Ready to Never Miss Another Match?
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Join thousands of football fans who trust TicketScoutie to keep them updated 
            on ticket availability and the best prices.
          </p>
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link
              to="/register"
              className="btn-primary inline-block px-8 py-3 font-semibold hover:scale-105 transition-transform"
            >
              Start Free Trial
            </Link>
            <Link
              to="/"
              className="btn-secondary inline-block px-8 py-3 font-semibold hover:scale-105 transition-transform"
            >
              View Matches
            </Link>
          </div>
        </div>

        {/* Coverage Preview */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Extensive Football Coverage
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We monitor tickets across multiple platforms, leagues, and teams to ensure you never miss out.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">16 Platforms</h3>
              <p className="text-gray-600">
                From official club stores to authorized resellers, we track tickets across all major platforms including UEFA, Ticketmaster, and specialist brokers.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">28 Leagues</h3>
              <p className="text-gray-600">
                Premier League, Champions League, La Liga, Serie A, Bundesliga, Ligue 1, and comprehensive coverage of European competitions.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">78+ Teams</h3>
              <p className="text-gray-600">
                All Premier League teams, top European clubs, Championship sides, and international teams across 20+ countries.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/"
              className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold transition-colors"
            >
              View Full Coverage Details →
            </Link>
          </div>
        </div>
      </main>
      <Footer />

      {/* PayPal Payment Modal */}
      {showPayPalPayment && selectedPlan && (
        <PayPalPaymentForm
          planType={selectedPlan.name}
          billingCycle={billingCycle}
          amount={selectedPlan.amount}
          onSuccess={handlePaymentSuccess}
          onCancel={handlePaymentCancel}
        />
      )}
    </div>
  );
}
