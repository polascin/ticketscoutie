import { useState, useEffect } from 'react';
import { 
  Calendar, Plus, Edit3, Trash2, Check, X, 
  Search, Filter, Clock, MapPin, ExternalLink,
  Star, Users
} from 'lucide-react';

interface Team {
  id: number;
  name: string;
  logo_url: string;
  league_id: number;
}

interface League {
  id: number;
  name: string;
  country: string;
  logo_url: string;
}

interface Match {
  id: number;
  home_team_id: number;
  away_team_id: number;
  league_id: number;
  match_date: string;
  venue: string;
  ticket_url: string;
  official_platform: string;
  is_high_demand: boolean;
  status: string;
  home_team_name: string;
  away_team_name: string;
  league_name: string;
  home_team_logo: string;
  away_team_logo: string;
  created_at: string;
  updated_at: string;
}

interface CreateMatchData {
  home_team_id: number;
  away_team_id: number;
  league_id: number;
  match_date: string;
  venue: string;
  ticket_url: string;
  official_platform: string;
  is_high_demand: boolean;
}

export default function MatchManagement() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [leagues, setLeagues] = useState<League[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingMatch, setEditingMatch] = useState<number | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterLeague, setFilterLeague] = useState<string>('all');

  const [formData, setFormData] = useState<CreateMatchData>({
    home_team_id: 0,
    away_team_id: 0,
    league_id: 0,
    match_date: '',
    venue: '',
    ticket_url: '',
    official_platform: '',
    is_high_demand: false
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [matchesResponse, teamsResponse, leaguesResponse] = await Promise.all([
        fetch('/api/matches'),
        fetch('/api/teams'),
        fetch('/api/leagues')
      ]);

      const [matchesData, teamsData, leaguesData] = await Promise.all([
        matchesResponse.json(),
        teamsResponse.json(),
        leaguesResponse.json()
      ]);

      setMatches(matchesData);
      setTeams(teamsData);
      setLeagues(leaguesData);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const createMatch = async () => {
    try {
      const response = await fetch('/api/matches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        loadData();
        setShowCreateForm(false);
        resetForm();
      }
    } catch (error) {
      console.error('Failed to create match:', error);
    }
  };

  const updateMatch = async (matchId: number) => {
    try {
      const response = await fetch(`/api/matches/${matchId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        loadData();
        setEditingMatch(null);
        resetForm();
      }
    } catch (error) {
      console.error('Failed to update match:', error);
    }
  };

  const deleteMatch = async (matchId: number) => {
    if (!confirm('Are you sure you want to delete this match?')) return;
    
    try {
      const response = await fetch(`/api/matches/${matchId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        loadData();
      }
    } catch (error) {
      console.error('Failed to delete match:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      home_team_id: 0,
      away_team_id: 0,
      league_id: 0,
      match_date: '',
      venue: '',
      ticket_url: '',
      official_platform: '',
      is_high_demand: false
    });
  };

  const startEdit = (match: Match) => {
    setFormData({
      home_team_id: match.home_team_id,
      away_team_id: match.away_team_id,
      league_id: match.league_id,
      match_date: match.match_date.slice(0, 16), // Format for datetime-local input
      venue: match.venue || '',
      ticket_url: match.ticket_url || '',
      official_platform: match.official_platform || '',
      is_high_demand: match.is_high_demand
    });
    setEditingMatch(match.id);
  };

  const getTeamsByLeague = (leagueId: number) => {
    return teams.filter(team => team.league_id === leagueId);
  };

  const filteredMatches = matches.filter(match => {
    const matchesSearch = searchQuery === '' || 
      match.home_team_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.away_team_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.league_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.venue?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === 'all' || match.status === filterStatus;
    const matchesLeague = filterLeague === 'all' || match.league_id.toString() === filterLeague;

    return matchesSearch && matchesStatus && matchesLeague;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-grey-200 rounded w-1/4"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-20 bg-grey-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-grey-900 flex items-center">
            <Calendar className="h-7 w-7 mr-3 text-emerald-600" />
            Match Management
          </h2>
          <p className="text-grey-600">Create, edit, and manage football matches</p>
        </div>
        
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Match
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-grey-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search matches..."
              className="w-full pl-10 pr-4 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">All Status</option>
            <option value="scheduled">Scheduled</option>
            <option value="live">Live</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <select
            value={filterLeague}
            onChange={(e) => setFilterLeague(e.target.value)}
            className="px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">All Leagues</option>
            {leagues.map((league) => (
              <option key={league.id} value={league.id}>
                {league.name}
              </option>
            ))}
          </select>

          <div className="flex items-center space-x-2 text-sm text-grey-600">
            <Filter className="h-4 w-4" />
            <span>{filteredMatches.length} of {matches.length} matches</span>
          </div>
        </div>
      </div>

      {/* Create Match Form */}
      {showCreateForm && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
          <h3 className="text-lg font-semibold text-grey-900 mb-4">Create New Match</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-grey-700 mb-1">League</label>
              <select
                value={formData.league_id}
                onChange={(e) => {
                  const leagueId = parseInt(e.target.value);
                  setFormData(prev => ({ 
                    ...prev, 
                    league_id: leagueId,
                    home_team_id: 0,
                    away_team_id: 0
                  }));
                }}
                className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value={0}>Select League</option>
                {leagues.map((league) => (
                  <option key={league.id} value={league.id}>
                    {league.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-grey-700 mb-1">Match Date & Time</label>
              <input
                type="datetime-local"
                value={formData.match_date}
                onChange={(e) => setFormData(prev => ({ ...prev, match_date: e.target.value }))}
                className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-grey-700 mb-1">Home Team</label>
              <select
                value={formData.home_team_id}
                onChange={(e) => setFormData(prev => ({ ...prev, home_team_id: parseInt(e.target.value) }))}
                className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                disabled={!formData.league_id}
              >
                <option value={0}>Select Home Team</option>
                {getTeamsByLeague(formData.league_id).map((team) => (
                  <option key={team.id} value={team.id}>
                    {team.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-grey-700 mb-1">Away Team</label>
              <select
                value={formData.away_team_id}
                onChange={(e) => setFormData(prev => ({ ...prev, away_team_id: parseInt(e.target.value) }))}
                className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                disabled={!formData.league_id}
              >
                <option value={0}>Select Away Team</option>
                {getTeamsByLeague(formData.league_id)
                  .filter(team => team.id !== formData.home_team_id)
                  .map((team) => (
                    <option key={team.id} value={team.id}>
                      {team.name}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-grey-700 mb-1">Venue</label>
              <input
                type="text"
                value={formData.venue}
                onChange={(e) => setFormData(prev => ({ ...prev, venue: e.target.value }))}
                placeholder="e.g., Emirates Stadium"
                className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-grey-700 mb-1">Official Platform</label>
              <input
                type="text"
                value={formData.official_platform}
                onChange={(e) => setFormData(prev => ({ ...prev, official_platform: e.target.value }))}
                placeholder="e.g., Arsenal.com, Ticketmaster"
                className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-grey-700 mb-1">Ticket URL</label>
              <input
                type="url"
                value={formData.ticket_url}
                onChange={(e) => setFormData(prev => ({ ...prev, ticket_url: e.target.value }))}
                placeholder="https://..."
                className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.is_high_demand}
                  onChange={(e) => setFormData(prev => ({ ...prev, is_high_demand: e.target.checked }))}
                  className="rounded border-grey-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span className="text-sm font-medium text-grey-700">Mark as high demand match</span>
              </label>
            </div>
          </div>

          <div className="flex items-center space-x-2 mt-6">
            <button
              onClick={createMatch}
              disabled={!formData.home_team_id || !formData.away_team_id || !formData.match_date}
              className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Check className="h-4 w-4 mr-2" />
              Create Match
            </button>
            
            <button
              onClick={() => {
                setShowCreateForm(false);
                resetForm();
              }}
              className="inline-flex items-center px-4 py-2 bg-grey-100 text-grey-700 text-sm font-medium rounded-lg hover:bg-grey-200"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Matches List */}
      <div className="bg-white rounded-xl shadow-sm border border-grey-100">
        {filteredMatches.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-grey-300 mx-auto mb-3" />
            <p className="text-grey-600 mb-2">No matches found</p>
            <p className="text-sm text-grey-500">
              {matches.length === 0 ? 'Create your first match to get started' : 'Try adjusting your search filters'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-grey-100">
            {filteredMatches.map((match) => (
              <div key={match.id} className="p-6">
                {editingMatch === match.id ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-grey-700 mb-1">Match Date & Time</label>
                        <input
                          type="datetime-local"
                          value={formData.match_date}
                          onChange={(e) => setFormData(prev => ({ ...prev, match_date: e.target.value }))}
                          className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-grey-700 mb-1">Venue</label>
                        <input
                          type="text"
                          value={formData.venue}
                          onChange={(e) => setFormData(prev => ({ ...prev, venue: e.target.value }))}
                          className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-grey-700 mb-1">Official Platform</label>
                        <input
                          type="text"
                          value={formData.official_platform}
                          onChange={(e) => setFormData(prev => ({ ...prev, official_platform: e.target.value }))}
                          className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-grey-700 mb-1">Ticket URL</label>
                        <input
                          type="url"
                          value={formData.ticket_url}
                          onChange={(e) => setFormData(prev => ({ ...prev, ticket_url: e.target.value }))}
                          className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={formData.is_high_demand}
                            onChange={(e) => setFormData(prev => ({ ...prev, is_high_demand: e.target.checked }))}
                            className="rounded border-grey-300 text-emerald-600 focus:ring-emerald-500"
                          />
                          <span className="text-sm font-medium text-grey-700">High demand match</span>
                        </label>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateMatch(match.id)}
                        className="inline-flex items-center px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700"
                      >
                        <Check className="h-4 w-4 mr-1" />
                        Save
                      </button>
                      
                      <button
                        onClick={() => {
                          setEditingMatch(null);
                          resetForm();
                        }}
                        className="inline-flex items-center px-3 py-1 bg-grey-100 text-grey-700 text-sm rounded-lg hover:bg-grey-200"
                      >
                        <X className="h-4 w-4 mr-1" />
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="text-sm font-medium text-grey-900">
                            {match.home_team_name} vs {match.away_team_name}
                          </div>
                          
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                            {match.league_name}
                          </span>

                          {match.is_high_demand && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-orange-100 text-orange-800">
                              <Star className="h-3 w-3 mr-1" />
                              High Demand
                            </span>
                          )}

                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                            match.status === 'scheduled' ? 'bg-green-100 text-green-800' :
                            match.status === 'live' ? 'bg-red-100 text-red-800' :
                            match.status === 'completed' ? 'bg-grey-100 text-grey-800' :
                            'bg-orange-100 text-orange-800'
                          }`}>
                            {match.status.charAt(0).toUpperCase() + match.status.slice(1)}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-grey-600">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4" />
                          <span>{formatDate(match.match_date)}</span>
                        </div>

                        {match.venue && (
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4" />
                            <span>{match.venue}</span>
                          </div>
                        )}

                        {match.official_platform && (
                          <div className="flex items-center space-x-2">
                            <Users className="h-4 w-4" />
                            <span>{match.official_platform}</span>
                          </div>
                        )}
                      </div>

                      {match.ticket_url && (
                        <div className="mt-2">
                          <a
                            href={match.ticket_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1 text-sm text-emerald-600 hover:text-emerald-700"
                          >
                            <ExternalLink className="h-3 w-3" />
                            <span>View Tickets</span>
                          </a>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => startEdit(match)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                        title="Edit match"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      
                      <button
                        onClick={() => deleteMatch(match.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                        title="Delete match"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
