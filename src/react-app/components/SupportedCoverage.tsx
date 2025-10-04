import { useState } from 'react';
import { 
  Globe, 
  Building, 
  Users, 
  Trophy, 
  ExternalLink, 
  Check, 
  Star,
  MapPin,
  Calendar,
  Shield
} from 'lucide-react';

interface Platform {
  name: string;
  type: 'official' | 'authorized' | 'secondary';
  url: string;
  description: string;
  coverage: string[];
}

interface League {
  name: string;
  country: string;
  teams: number;
  platforms: string[];
  tier: 'tier1' | 'tier2' | 'tier3';
}

interface Team {
  name: string;
  league: string;
  city: string;
  coverage: 'full' | 'partial' | 'limited';
}

export default function SupportedCoverage() {
  const [activeTab, setActiveTab] = useState<'platforms' | 'leagues' | 'teams'>('platforms');

  const platforms: Platform[] = [
    {
      name: 'Ticketmaster UK',
      type: 'official',
      url: 'https://ticketmaster.co.uk',
      description: 'Primary official ticketing partner for major venues and events',
      coverage: ['Premier League', 'Champions League', 'FA Cup', 'Major Stadiums']
    },
    {
      name: 'Club Official Stores',
      type: 'official',
      url: '',
      description: 'Direct sales from individual football club websites',
      coverage: ['All Premier League Clubs', 'Championship Clubs', 'European Clubs']
    },
    {
      name: 'UEFA.com',
      type: 'official',
      url: 'https://uefa.com',
      description: 'Official UEFA ticket portal for European competitions',
      coverage: ['Champions League', 'Europa League', 'Euro Championships', 'Nations League']
    },
    {
      name: 'The FA',
      type: 'official',
      url: 'https://thefa.com',
      description: 'Official Football Association ticket sales',
      coverage: ['FA Cup', 'England Internationals', 'Community Shield', 'Wembley Events']
    },
    {
      name: 'StubHub',
      type: 'secondary',
      url: 'https://stubhub.co.uk',
      description: 'Official secondary market for verified ticket resales',
      coverage: ['Premier League', 'International Matches', 'Tournament Finals']
    },
    {
      name: 'Viagogo',
      type: 'secondary',
      url: 'https://viagogo.co.uk',
      description: 'Global ticket marketplace with buyer protection',
      coverage: ['European Leagues', 'International Tournaments', 'Cup Finals']
    },
    {
      name: 'SeatPick',
      type: 'authorized',
      url: 'https://seatpick.com',
      description: 'Authorized reseller with guaranteed authentic tickets',
      coverage: ['Premier League', 'La Liga', 'Serie A', 'Bundesliga']
    },
    {
      name: 'Football Ticket Net',
      type: 'authorized',
      url: 'https://footballticketnet.com',
      description: 'Specialist football ticket broker for European matches',
      coverage: ['European Away Days', 'International Matches', 'Tournament Packages']
    },
    {
      name: 'Livefootballtickets',
      type: 'authorized',
      url: 'https://livefootballtickets.com',
      description: 'Premium football ticket provider with hospitality options',
      coverage: ['Champions League', 'Premier League VIP', 'International Finals']
    },
    {
      name: 'P1 Travel',
      type: 'authorized',
      url: 'https://p1travel.com',
      description: 'Sports travel packages including match tickets',
      coverage: ['Away Travel Packages', 'European Tours', 'Tournament Packages']
    },
    {
      name: 'TicketGum',
      type: 'secondary',
      url: 'https://ticketgum.com',
      description: 'European ticket marketplace with instant delivery',
      coverage: ['European Leagues', 'International Fixtures', 'Cup Competitions']
    },
    {
      name: 'Ticket Network',
      type: 'secondary',
      url: 'https://ticketnetwork.com',
      description: 'Global ticket resale platform with seller guarantees',
      coverage: ['Premier League', 'La Liga', 'International Matches']
    },
    {
      name: 'GFFN Tickets',
      type: 'authorized',
      url: 'https://gffn.com',
      description: 'Specialist broker for French and European football',
      coverage: ['Ligue 1', 'Champions League', 'European Away Days']
    },
    {
      name: 'Sport Events 365',
      type: 'authorized',
      url: 'https://sportevents365.com',
      description: 'Premium hospitality and match ticket packages',
      coverage: ['VIP Packages', 'Corporate Events', 'Tournament Finals']
    },
    {
      name: 'GetMeIn',
      type: 'secondary',
      url: 'https://getmein.com',
      description: 'UK-based ticket marketplace with face value protection',
      coverage: ['Premier League', 'Championship', 'FA Cup']
    },
    {
      name: 'Ticketbis',
      type: 'secondary',
      url: 'https://ticketbis.com',
      description: 'International ticket marketplace owned by StubHub',
      coverage: ['European Leagues', 'International Competitions', 'World Cup']
    }
  ];

  const leagues: League[] = [
    {
      name: 'Premier League',
      country: 'England',
      teams: 20,
      platforms: ['Ticketmaster', 'Club Stores', 'StubHub', 'Viagogo'],
      tier: 'tier1'
    },
    {
      name: 'Champions League',
      country: 'Europe',
      teams: 32,
      platforms: ['UEFA', 'Club Stores', 'SeatPick', 'Football Ticket Net'],
      tier: 'tier1'
    },
    {
      name: 'Championship',
      country: 'England',
      teams: 24,
      platforms: ['Club Stores', 'Ticketmaster', 'SeatPick'],
      tier: 'tier1'
    },
    {
      name: 'La Liga',
      country: 'Spain',
      teams: 20,
      platforms: ['Club Stores', 'SeatPick', 'Viagogo'],
      tier: 'tier1'
    },
    {
      name: 'Serie A',
      country: 'Italy',
      teams: 20,
      platforms: ['Club Stores', 'SeatPick', 'Viagogo'],
      tier: 'tier1'
    },
    {
      name: 'Bundesliga',
      country: 'Germany',
      teams: 18,
      platforms: ['Club Stores', 'SeatPick'],
      tier: 'tier1'
    },
    {
      name: 'Ligue 1',
      country: 'France',
      teams: 20,
      platforms: ['Club Stores', 'Viagogo', 'GFFN Tickets'],
      tier: 'tier1'
    },
    {
      name: 'Europa League',
      country: 'Europe',
      teams: 48,
      platforms: ['UEFA', 'Club Stores', 'Football Ticket Net'],
      tier: 'tier1'
    },
    {
      name: 'Europa Conference League',
      country: 'Europe',
      teams: 32,
      platforms: ['UEFA', 'Club Stores', 'SeatPick'],
      tier: 'tier1'
    },
    {
      name: 'FA Cup',
      country: 'England',
      teams: 124,
      platforms: ['FA', 'Ticketmaster', 'Club Stores'],
      tier: 'tier1'
    },
    {
      name: 'Carabao Cup',
      country: 'England',
      teams: 92,
      platforms: ['Club Stores', 'Ticketmaster'],
      tier: 'tier2'
    },
    {
      name: 'Eredivisie',
      country: 'Netherlands',
      teams: 18,
      platforms: ['Club Stores', 'SeatPick'],
      tier: 'tier2'
    },
    {
      name: 'Primeira Liga',
      country: 'Portugal',
      teams: 18,
      platforms: ['Club Stores', 'Viagogo'],
      tier: 'tier2'
    },
    {
      name: 'Belgian Pro League',
      country: 'Belgium',
      teams: 16,
      platforms: ['Club Stores', 'SeatPick'],
      tier: 'tier2'
    },
    {
      name: 'Scottish Premiership',
      country: 'Scotland',
      teams: 12,
      platforms: ['Club Stores', 'Ticketmaster'],
      tier: 'tier2'
    },
    {
      name: 'Bundesliga 2',
      country: 'Germany',
      teams: 18,
      platforms: ['Club Stores'],
      tier: 'tier2'
    },
    {
      name: 'Serie B',
      country: 'Italy',
      teams: 20,
      platforms: ['Club Stores'],
      tier: 'tier2'
    },
    {
      name: 'La Liga 2',
      country: 'Spain',
      teams: 22,
      platforms: ['Club Stores'],
      tier: 'tier2'
    },
    {
      name: 'Ligue 2',
      country: 'France',
      teams: 20,
      platforms: ['Club Stores'],
      tier: 'tier2'
    },
    {
      name: 'Liga MX',
      country: 'Mexico',
      teams: 18,
      platforms: ['Club Stores', 'Viagogo'],
      tier: 'tier2'
    },
    {
      name: 'MLS',
      country: 'USA/Canada',
      teams: 30,
      platforms: ['Club Stores', 'Ticketmaster'],
      tier: 'tier2'
    },
    {
      name: 'UEFA Nations League',
      country: 'Europe',
      teams: 55,
      platforms: ['UEFA', 'National FAs'],
      tier: 'tier1'
    },
    {
      name: 'World Cup Qualifiers',
      country: 'Global',
      teams: 211,
      platforms: ['FIFA', 'National FAs'],
      tier: 'tier1'
    },
    {
      name: 'League One',
      country: 'England',
      teams: 24,
      platforms: ['Club Stores', 'Ticketmaster'],
      tier: 'tier2'
    },
    {
      name: 'League Two',
      country: 'England',
      teams: 24,
      platforms: ['Club Stores'],
      tier: 'tier3'
    },
    {
      name: 'National League',
      country: 'England',
      teams: 24,
      platforms: ['Club Stores'],
      tier: 'tier3'
    },
    {
      name: 'Women\'s Super League',
      country: 'England',
      teams: 12,
      platforms: ['Club Stores', 'FA'],
      tier: 'tier2'
    },
    {
      name: 'Women\'s Champions League',
      country: 'Europe',
      teams: 16,
      platforms: ['UEFA', 'Club Stores'],
      tier: 'tier2'
    }
  ];

  const topTeams: Team[] = [
    // Premier League - All 20 Teams
    { name: 'Manchester United', league: 'Premier League', city: 'Manchester', coverage: 'full' },
    { name: 'Manchester City', league: 'Premier League', city: 'Manchester', coverage: 'full' },
    { name: 'Liverpool', league: 'Premier League', city: 'Liverpool', coverage: 'full' },
    { name: 'Arsenal', league: 'Premier League', city: 'London', coverage: 'full' },
    { name: 'Chelsea', league: 'Premier League', city: 'London', coverage: 'full' },
    { name: 'Tottenham Hotspur', league: 'Premier League', city: 'London', coverage: 'full' },
    { name: 'Newcastle United', league: 'Premier League', city: 'Newcastle', coverage: 'full' },
    { name: 'West Ham United', league: 'Premier League', city: 'London', coverage: 'full' },
    { name: 'Brighton & Hove Albion', league: 'Premier League', city: 'Brighton', coverage: 'full' },
    { name: 'Aston Villa', league: 'Premier League', city: 'Birmingham', coverage: 'full' },
    { name: 'Crystal Palace', league: 'Premier League', city: 'London', coverage: 'full' },
    { name: 'Fulham', league: 'Premier League', city: 'London', coverage: 'full' },
    { name: 'Brentford', league: 'Premier League', city: 'London', coverage: 'full' },
    { name: 'Wolverhampton Wanderers', league: 'Premier League', city: 'Wolverhampton', coverage: 'full' },
    { name: 'Everton', league: 'Premier League', city: 'Liverpool', coverage: 'full' },
    { name: 'Nottingham Forest', league: 'Premier League', city: 'Nottingham', coverage: 'full' },
    { name: 'AFC Bournemouth', league: 'Premier League', city: 'Bournemouth', coverage: 'full' },
    { name: 'Sheffield United', league: 'Premier League', city: 'Sheffield', coverage: 'full' },
    { name: 'Burnley', league: 'Premier League', city: 'Burnley', coverage: 'full' },
    { name: 'Luton Town', league: 'Premier League', city: 'Luton', coverage: 'full' },

    // La Liga - Top Teams
    { name: 'Real Madrid', league: 'La Liga', city: 'Madrid', coverage: 'full' },
    { name: 'FC Barcelona', league: 'La Liga', city: 'Barcelona', coverage: 'full' },
    { name: 'Atlético Madrid', league: 'La Liga', city: 'Madrid', coverage: 'full' },
    { name: 'Sevilla', league: 'La Liga', city: 'Seville', coverage: 'full' },
    { name: 'Real Sociedad', league: 'La Liga', city: 'San Sebastián', coverage: 'partial' },
    { name: 'Valencia', league: 'La Liga', city: 'Valencia', coverage: 'partial' },
    { name: 'Villarreal', league: 'La Liga', city: 'Villarreal', coverage: 'partial' },
    { name: 'Real Betis', league: 'La Liga', city: 'Seville', coverage: 'partial' },
    { name: 'Athletic Bilbao', league: 'La Liga', city: 'Bilbao', coverage: 'partial' },

    // Serie A - Top Teams
    { name: 'Juventus', league: 'Serie A', city: 'Turin', coverage: 'full' },
    { name: 'AC Milan', league: 'Serie A', city: 'Milan', coverage: 'full' },
    { name: 'Inter Milan', league: 'Serie A', city: 'Milan', coverage: 'full' },
    { name: 'Napoli', league: 'Serie A', city: 'Naples', coverage: 'full' },
    { name: 'AS Roma', league: 'Serie A', city: 'Rome', coverage: 'partial' },
    { name: 'Lazio', league: 'Serie A', city: 'Rome', coverage: 'partial' },
    { name: 'Atalanta', league: 'Serie A', city: 'Bergamo', coverage: 'partial' },
    { name: 'Fiorentina', league: 'Serie A', city: 'Florence', coverage: 'partial' },

    // Bundesliga - Top Teams
    { name: 'Bayern Munich', league: 'Bundesliga', city: 'Munich', coverage: 'full' },
    { name: 'Borussia Dortmund', league: 'Bundesliga', city: 'Dortmund', coverage: 'full' },
    { name: 'RB Leipzig', league: 'Bundesliga', city: 'Leipzig', coverage: 'full' },
    { name: 'Bayer Leverkusen', league: 'Bundesliga', city: 'Leverkusen', coverage: 'partial' },
    { name: 'Borussia Mönchengladbach', league: 'Bundesliga', city: 'Mönchengladbach', coverage: 'partial' },
    { name: 'Eintracht Frankfurt', league: 'Bundesliga', city: 'Frankfurt', coverage: 'partial' },
    { name: 'VfL Wolfsburg', league: 'Bundesliga', city: 'Wolfsburg', coverage: 'partial' },
    { name: 'FC Union Berlin', league: 'Bundesliga', city: 'Berlin', coverage: 'partial' },

    // Ligue 1 - Top Teams
    { name: 'Paris Saint-Germain', league: 'Ligue 1', city: 'Paris', coverage: 'full' },
    { name: 'Olympique Marseille', league: 'Ligue 1', city: 'Marseille', coverage: 'full' },
    { name: 'Olympique Lyonnais', league: 'Ligue 1', city: 'Lyon', coverage: 'partial' },
    { name: 'AS Monaco', league: 'Ligue 1', city: 'Monaco', coverage: 'partial' },
    { name: 'OGC Nice', league: 'Ligue 1', city: 'Nice', coverage: 'partial' },
    { name: 'Lille OSC', league: 'Ligue 1', city: 'Lille', coverage: 'partial' },

    // Championship - Top Teams
    { name: 'Leicester City', league: 'Championship', city: 'Leicester', coverage: 'full' },
    { name: 'Leeds United', league: 'Championship', city: 'Leeds', coverage: 'full' },
    { name: 'Norwich City', league: 'Championship', city: 'Norwich', coverage: 'partial' },
    { name: 'West Bromwich Albion', league: 'Championship', city: 'West Bromwich', coverage: 'partial' },
    { name: 'Middlesbrough', league: 'Championship', city: 'Middlesbrough', coverage: 'partial' },
    { name: 'Cardiff City', league: 'Championship', city: 'Cardiff', coverage: 'partial' },

    // Eredivisie - Top Teams
    { name: 'Ajax', league: 'Eredivisie', city: 'Amsterdam', coverage: 'full' },
    { name: 'PSV Eindhoven', league: 'Eredivisie', city: 'Eindhoven', coverage: 'full' },
    { name: 'Feyenoord', league: 'Eredivisie', city: 'Rotterdam', coverage: 'partial' },
    { name: 'AZ Alkmaar', league: 'Eredivisie', city: 'Alkmaar', coverage: 'partial' },

    // Portuguese Liga - Top Teams
    { name: 'FC Porto', league: 'Primeira Liga', city: 'Porto', coverage: 'partial' },
    { name: 'Benfica', league: 'Primeira Liga', city: 'Lisbon', coverage: 'partial' },
    { name: 'Sporting CP', league: 'Primeira Liga', city: 'Lisbon', coverage: 'partial' },

    // Scottish Premiership
    { name: 'Celtic', league: 'Scottish Premiership', city: 'Glasgow', coverage: 'full' },
    { name: 'Rangers', league: 'Scottish Premiership', city: 'Glasgow', coverage: 'full' },
    { name: 'Aberdeen', league: 'Scottish Premiership', city: 'Aberdeen', coverage: 'partial' },

    // Belgian Pro League
    { name: 'Club Brugge', league: 'Belgian Pro League', city: 'Bruges', coverage: 'partial' },
    { name: 'Anderlecht', league: 'Belgian Pro League', city: 'Brussels', coverage: 'partial' },
    { name: 'Genk', league: 'Belgian Pro League', city: 'Genk', coverage: 'partial' },

    // International Teams (Major National Teams)
    { name: 'England', league: 'International', city: 'London', coverage: 'full' },
    { name: 'France', league: 'International', city: 'Paris', coverage: 'full' },
    { name: 'Germany', league: 'International', city: 'Berlin', coverage: 'full' },
    { name: 'Spain', league: 'International', city: 'Madrid', coverage: 'full' },
    { name: 'Italy', league: 'International', city: 'Rome', coverage: 'full' },
    { name: 'Portugal', league: 'International', city: 'Lisbon', coverage: 'full' },
    { name: 'Netherlands', league: 'International', city: 'Amsterdam', coverage: 'full' },
    { name: 'Belgium', league: 'International', city: 'Brussels', coverage: 'partial' },
    { name: 'Croatia', league: 'International', city: 'Zagreb', coverage: 'partial' },
    { name: 'Scotland', league: 'International', city: 'Glasgow', coverage: 'partial' },
    { name: 'Wales', league: 'International', city: 'Cardiff', coverage: 'partial' }
  ];

  const getPlatformTypeColor = (type: Platform['type']) => {
    switch (type) {
      case 'official': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'authorized': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'secondary': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTierColor = (tier: League['tier']) => {
    switch (tier) {
      case 'tier1': return 'bg-gold-100 text-gold-800 border-gold-200';
      case 'tier2': return 'bg-silver-100 text-silver-800 border-silver-200';
      case 'tier3': return 'bg-bronze-100 text-bronze-800 border-bronze-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCoverageColor = (coverage: Team['coverage']) => {
    switch (coverage) {
      case 'full': return 'text-emerald-600';
      case 'partial': return 'text-orange-600';
      case 'limited': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const tabs = [
    { id: 'platforms' as const, label: 'Platforms', icon: Building, count: platforms.length },
    { id: 'leagues' as const, label: 'Leagues', icon: Trophy, count: leagues.length },
    { id: 'teams' as const, label: 'Top Teams', icon: Users, count: topTeams.length }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 rounded-3xl p-8 border border-slate-200">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center justify-center">
          <Globe className="h-8 w-8 mr-3 text-emerald-600" />
          Comprehensive Football Coverage
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We monitor tickets across multiple platforms, leagues, and teams to ensure you never miss out on your favourite matches
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
          <Building className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{platforms.length}</div>
          <div className="text-sm text-gray-600">Ticket Platforms</div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
          <Trophy className="h-6 w-6 text-blue-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{leagues.length}</div>
          <div className="text-sm text-gray-600">Football Leagues</div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
          <Users className="h-6 w-6 text-purple-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{topTeams.length}+</div>
          <div className="text-sm text-gray-600">Professional Teams</div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
          <MapPin className="h-6 w-6 text-red-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">20+</div>
          <div className="text-sm text-gray-600">Countries Covered</div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-emerald-600 shadow-md border border-emerald-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              <Icon className="h-5 w-5 mr-2" />
              {tab.label}
              <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                activeTab === tab.id
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Content Sections */}
      <div className="space-y-6">
        {/* Platforms */}
        {activeTab === 'platforms' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {platforms.map((platform, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/90 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="p-2 bg-emerald-100 rounded-lg mr-3">
                        <Building className="h-5 w-5 text-emerald-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{platform.name}</h4>
                        <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full border ${getPlatformTypeColor(platform.type)}`}>
                          {platform.type.charAt(0).toUpperCase() + platform.type.slice(1)}
                        </span>
                      </div>
                    </div>
                    
                    {platform.url && (
                      <a
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3">{platform.description}</p>
                  
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-gray-700 mb-2">Coverage:</div>
                    <div className="flex flex-wrap gap-1">
                      {platform.coverage.map((item, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Leagues */}
        {activeTab === 'leagues' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {leagues.map((league, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/90 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Trophy className="h-5 w-5 text-blue-600 mr-3" />
                      <div>
                        <h4 className="font-semibold text-gray-900">{league.name}</h4>
                        <p className="text-sm text-gray-600">{league.country}</p>
                      </div>
                    </div>
                    
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getTierColor(league.tier)}`}>
                      {league.tier.replace('tier', 'Tier ')}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Teams:</span>
                      <span className="font-medium text-gray-900">{league.teams}</span>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="text-xs font-medium text-gray-700">Available on:</div>
                      <div className="flex flex-wrap gap-1">
                        {league.platforms.map((platform, idx) => (
                          <span key={idx} className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                            {platform}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Teams */}
        {activeTab === 'teams' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {topTeams.map((team, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/90 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Users className="h-5 w-5 text-purple-600 mr-3" />
                      <div>
                        <h4 className="font-semibold text-gray-900">{team.name}</h4>
                        <p className="text-sm text-gray-600">{team.league}</p>
                      </div>
                    </div>
                    
                    <div className={`text-sm font-medium ${getCoverageColor(team.coverage)}`}>
                      {team.coverage.charAt(0).toUpperCase() + team.coverage.slice(1)}
                    </div>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{team.city}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Coverage Notes */}
      <div className="mt-8 bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <Shield className="h-5 w-5 mr-2 text-blue-600" />
          Coverage Notes
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Platform Types:</h4>
            <ul className="space-y-1">
              <li className="flex items-center">
                <div className="w-3 h-3 bg-emerald-500 rounded-full mr-2"></div>
                <strong>Official:</strong> Direct from clubs/venues
              </li>
              <li className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                <strong>Authorized:</strong> Licensed resellers
              </li>
              <li className="flex items-center">
                <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                <strong>Secondary:</strong> Fan-to-fan marketplaces
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Coverage Levels:</h4>
            <ul className="space-y-1">
              <li className="flex items-center">
                <Check className="h-3 w-3 text-emerald-500 mr-2" />
                <strong>Full:</strong> All home & away matches
              </li>
              <li className="flex items-center">
                <Star className="h-3 w-3 text-orange-500 mr-2" />
                <strong>Partial:</strong> Major matches only
              </li>
              <li className="flex items-center">
                <Calendar className="h-3 w-3 text-red-500 mr-2" />
                <strong>Limited:</strong> High-profile fixtures
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500">
          <p>
            <strong>Note:</strong> Coverage may vary by season and is subject to change. We continuously monitor new platforms 
            and expand our coverage. Some tickets may only be available through official channels or require membership.
          </p>
        </div>
      </div>
    </div>
  );
}
