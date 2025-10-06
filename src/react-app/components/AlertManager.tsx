import { useState, useEffect } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { 
  Plus, 
  Bell, 
  Trash2, 
  Edit3, 
  AlertCircle, 
  Calendar, 
  Users, 
  TrendingUp,
  Settings,
  Target,
  Clock,
  Search,
  Filter
} from 'lucide-react';
import type { MochaUser, Alert, Team, League, AlertFilter } from '@/shared/types';

export default function AlertManager() {
  const { user } = useAuth();
  const typedUser = user as MochaUser | null;
  
  // State management
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [leagues, setLeagues] = useState<League[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // UI state
  const [showCreateForm, setShowCreateForm] = useState(false);
  
  const [filter, setFilter] = useState<AlertFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Form state
  const [formData, setFormData] = useState({
    type: 'team' as 'team' | 'league',
    team_id: '',
    league_id: '',
    alert_type: 'availability' as 'availability' | 'price_drop' | 'high_demand',
    price_threshold: ''
  });

  // Load data on mount
  useEffect(() => {
    if (typedUser) {
      Promise.all([
        loadAlerts(),
        loadTeamsAndLeagues()
      ]);
    }
  }, [typedUser]);

  // Filter alerts based on current filters
  const filteredAlerts = alerts.filter(alert => {
    // Filter by status
    if (filter === 'active' && !alert.is_active) return false;
    if (filter === 'inactive' && alert.is_active) return false;
    if (filter === 'team' && !alert.team_id) return false;
    if (filter === 'league' && !alert.league_id) return false;
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesTeam = alert.team_name?.toLowerCase().includes(query);
      const matchesLeague = alert.league_name?.toLowerCase().includes(query);
      const matchesType = alert.alert_type.toLowerCase().includes(query);
      
      if (!matchesTeam && !matchesLeague && !matchesType) return false;
    }
    
    return true;
  });

  const loadAlerts = async () => {
    try {
      const response = await fetch('/api/alerts');
      if (response.ok) {
        const data = await response.json();
        setAlerts(data);
      } else {
        throw new Error('Failed to load alerts');
      }
    } catch (error) {
      console.error('Failed to load alerts:', error);
      setError('Failed to load alerts');
    } finally {
      setLoading(false);
    }
  };

  const loadTeamsAndLeagues = async () => {
    try {
      const [teamsRes, leaguesRes] = await Promise.all([
        fetch('/api/teams?limit=200'),
        fetch('/api/leagues')
      ]);
      
      if (teamsRes.ok && leaguesRes.ok) {
        const [teamsData, leaguesData] = await Promise.all([
          teamsRes.json(),
          leaguesRes.json()
        ]);
        
        setTeams(teamsData);
        setLeagues(leaguesData);
      }
    } catch (error) {
      console.error('Failed to load teams and leagues:', error);
    }
  };

  const createAlert = async () => {
    setSaving(true);
    setError(null);
    
    try {
      const alertData = {
        ...(formData.type === 'team' 
          ? { team_id: parseInt(formData.team_id) } 
          : { league_id: parseInt(formData.league_id) }
        ),
        alert_type: formData.alert_type,
        ...(formData.price_threshold && { 
          price_threshold: parseFloat(formData.price_threshold) 
        })
      };

      const response = await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(alertData)
      });

      if (response.ok) {
        await loadAlerts();
        setShowCreateForm(false);
        resetForm();
      } else {
        const errorData = await response.json();
        if (response.status === 403 && errorData.code === 'ALERT_LIMIT_REACHED') {
          setError(`${errorData.message} Upgrade to Pro for unlimited alerts.`);
        } else {
          setError(errorData.error || 'Failed to create alert');
        }
      }
    } catch (error) {
      console.error('Failed to create alert:', error);
      setError('Failed to create alert');
    } finally {
      setSaving(false);
    }
  };

  const updateAlert = async (alertId: number, updates: Partial<Alert>) => {
    try {
      const response = await fetch(`/api/alerts/${alertId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (response.ok) {
        await loadAlerts();
      } else {
        throw new Error('Failed to update alert');
      }
    } catch (error) {
      console.error('Failed to update alert:', error);
      setError('Failed to update alert');
    }
  };

  const deleteAlert = async (alertId: number) => {
    if (!confirm('Are you sure you want to delete this alert?')) return;
    
    try {
      const response = await fetch(`/api/alerts/${alertId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        await loadAlerts();
      } else {
        throw new Error('Failed to delete alert');
      }
    } catch (error) {
      console.error('Failed to delete alert:', error);
      setError('Failed to delete alert');
    }
  };

  const resetForm = () => {
    setFormData({
      type: 'team',
      team_id: '',
      league_id: '',
      alert_type: 'availability',
      price_threshold: ''
    });
  };

  const formatAlertType = (type: string) => {
    const types = {
      availability: 'Ticket Availability',
      price_drop: 'Price Drop',
      high_demand: 'High Demand',
      last_chance: 'Last Chance'
    };
    return types[type as keyof typeof types] || type;
  };

  const getAlertIcon = (type: string) => {
    const icons = {
      availability: Bell,
      price_drop: TrendingUp,
      high_demand: Target,
      last_chance: Clock
    };
    return icons[type as keyof typeof icons] || AlertCircle;
  };

  const getAlertColor = (type: string) => {
    const colors = {
      availability: 'text-emerald-600 bg-emerald-50',
      price_drop: 'text-green-600 bg-green-50',
      high_demand: 'text-red-600 bg-red-50',
      last_chance: 'text-orange-600 bg-orange-50'
    };
    return colors[type as keyof typeof colors] || 'text-grey-600 bg-grey-50';
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-grey-900">Alert Management</h2>
          <p className="text-grey-600 mt-1">
            Manage your ticket alerts and get notified when matches become available
          </p>
        </div>
        
        <button
          onClick={() => setShowCreateForm(true)}
          className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Alert
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
          <AlertCircle className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="text-sm font-medium text-red-800">Error</h3>
            <p className="text-sm text-red-700 mt-1">{error}</p>
          </div>
          <button
            onClick={() => setError(null)}
            className="ml-auto text-red-400 hover:text-red-600"
          >
            ×
          </button>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { 
            label: 'Active Alerts', 
            value: alerts.filter(a => a.is_active).length, 
            icon: Bell, 
            color: 'text-emerald-600 bg-emerald-50' 
          },
          { 
            label: 'Total Alerts', 
            value: alerts.length, 
            icon: Target, 
            color: 'text-blue-600 bg-blue-50' 
          },
          { 
            label: 'Team Alerts', 
            value: alerts.filter(a => a.team_id).length, 
            icon: Users, 
            color: 'text-purple-600 bg-purple-50' 
          },
          { 
            label: 'League Alerts', 
            value: alerts.filter(a => a.league_id).length, 
            icon: Calendar, 
            color: 'text-orange-600 bg-orange-50' 
          }
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-4 border border-grey-100 shadow-sm">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="ml-3">
                  <p className="text-2xl font-bold text-grey-900">{stat.value}</p>
                  <p className="text-sm text-grey-600">{stat.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl border border-grey-100 shadow-sm">
        <div className="p-4 border-b border-grey-100">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-grey-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search alerts by team, league, or type..."
                className="w-full pl-10 pr-4 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
            
            {/* Filter dropdown */}
            <div className="relative">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as AlertFilter)}
                className="appearance-none bg-white border border-grey-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">All Alerts</option>
                <option value="active">Active Only</option>
                <option value="inactive">Inactive Only</option>
                <option value="team">Team Alerts</option>
                <option value="league">League Alerts</option>
              </select>
              <Filter className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-grey-400 pointer-events-none" />
            </div>
          </div>
        </div>
        
        <div className="p-4">
          <div className="text-sm text-grey-600">
            Showing {filteredAlerts.length} of {alerts.length} alerts
          </div>
        </div>
      </div>

      {/* Create Alert Form */}
      {showCreateForm && (
        <div className="bg-white rounded-xl p-6 border border-grey-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-grey-900">Create New Alert</h3>
            <button
              onClick={() => {
                setShowCreateForm(false);
                resetForm();
                setError(null);
              }}
              className="text-grey-400 hover:text-grey-600 transition-colors"
            >
              ×
            </button>
          </div>
          
          <div className="space-y-6">
            {/* Alert Type Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => setFormData({ ...formData, type: 'team' })}
                className={`p-4 rounded-lg border-2 text-left transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  formData.type === 'team'
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-grey-200 hover:border-grey-300'
                }`}
              >
                <Users className="h-5 w-5 text-emerald-600 mb-2" />
                <div className="font-medium">Team Alert</div>
                <div className="text-sm text-grey-600">Monitor specific team matches</div>
              </button>
              
              <button
                onClick={() => setFormData({ ...formData, type: 'league' })}
                className={`p-4 rounded-lg border-2 text-left transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  formData.type === 'league'
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-grey-200 hover:border-grey-300'
                }`}
              >
                <Calendar className="h-5 w-5 text-emerald-600 mb-2" />
                <div className="font-medium">League Alert</div>
                <div className="text-sm text-grey-600">Monitor entire league</div>
              </button>
            </div>

            {/* Team/League Selection */}
            {formData.type === 'team' ? (
              <div>
                <label className="block text-sm font-medium text-grey-700 mb-2">
                  Select Team
                </label>
                <select
                  value={formData.team_id}
                  onChange={(e) => setFormData({ ...formData, team_id: e.target.value })}
                  className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                >
                  <option value="">Choose a team...</option>
                  {teams.map((team) => (
                    <option key={team.id} value={team.id}>
                      {team.name}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-grey-700 mb-2">
                  Select League
                </label>
                <select
                  value={formData.league_id}
                  onChange={(e) => setFormData({ ...formData, league_id: e.target.value })}
                  className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                >
                  <option value="">Choose a league...</option>
                  {leagues.map((league) => (
                    <option key={league.id} value={league.id}>
                      {league.name} ({league.country})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Alert Type */}
            <div>
              <label className="block text-sm font-medium text-grey-700 mb-2">
                Alert Type
              </label>
              <select
                value={formData.alert_type}
                onChange={(e) => setFormData({ ...formData, alert_type: e.target.value as any })}
                className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="availability">Ticket Availability</option>
                <option value="price_drop">Price Drop</option>
                <option value="high_demand">High Demand</option>
              </select>
            </div>

            {/* Price Threshold */}
            {formData.alert_type === 'price_drop' && (
              <div>
                <label className="block text-sm font-medium text-grey-700 mb-2">
                  Maximum Price (£)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price_threshold}
                  onChange={(e) => setFormData({ ...formData, price_threshold: e.target.value })}
                  className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="e.g. 50.00"
                />
                <p className="text-xs text-grey-500 mt-1">
                  You'll be notified when tickets are available at or below this price
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={createAlert}
                disabled={saving || (!formData.team_id && !formData.league_id)}
                className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-2 px-4 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
              >
                {saving ? 'Creating...' : 'Create Alert'}
              </button>
              <button
                onClick={() => {
                  setShowCreateForm(false);
                  resetForm();
                  setError(null);
                }}
                className="px-4 py-2 border border-grey-300 text-grey-700 rounded-lg hover:bg-grey-50 transition-colors focus:outline-none focus:ring-2 focus:ring-grey-500 focus:ring-offset-2"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-grey-200">
            <Bell className="h-12 w-12 text-grey-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-grey-900 mb-2">
              {alerts.length === 0 ? 'No alerts yet' : 'No alerts match your filters'}
            </h3>
            <p className="text-grey-600 mb-6">
              {alerts.length === 0 
                ? 'Create your first alert to get notified about ticket availability'
                : 'Try adjusting your search or filter criteria'
              }
            </p>
            {alerts.length === 0 && (
              <button
                onClick={() => setShowCreateForm(true)}
                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Alert
              </button>
            )}
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const AlertIcon = getAlertIcon(alert.alert_type);
            return (
              <div key={alert.id} className="bg-white rounded-xl p-6 border border-grey-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className={`p-3 rounded-lg ${getAlertColor(alert.alert_type)}`}>
                      <AlertIcon className="h-6 w-6" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-grey-900 truncate">
                          {alert.team_name || alert.league_name}
                        </h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          alert.is_active 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : 'bg-grey-100 text-grey-800'
                        }`}>
                          {alert.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      
                      <p className="text-sm text-grey-600 mb-2">
                        {formatAlertType(alert.alert_type)}
                        {alert.price_threshold && ` (max £${alert.price_threshold})`}
                      </p>
                      
                      <div className="flex items-center text-xs text-grey-500 space-x-4">
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          Created {new Date(alert.created_at).toLocaleDateString('en-GB')}
                        </div>
                        {alert.last_notified_at && (
                          <div className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            Last notified {new Date(alert.last_notified_at).toLocaleDateString('en-GB')}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => updateAlert(alert.id, { is_active: !alert.is_active })}
                      className={`p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                        alert.is_active 
                          ? 'text-orange-600 hover:bg-orange-50' 
                          : 'text-emerald-600 hover:bg-emerald-50'
                      }`}
                      title={alert.is_active ? 'Deactivate alert' : 'Activate alert'}
                    >
                      {alert.is_active ? (
                        <Settings className="h-4 w-4" />
                      ) : (
                        <Bell className="h-4 w-4" />
                      )}
                    </button>
                    
                    <button
                      onClick={() => {/* Edit functionality coming soon */}}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                      title="Edit alert"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    
                    <button
                      onClick={() => deleteAlert(alert.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
                      title="Delete alert"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
