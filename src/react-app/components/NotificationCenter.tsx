import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { 
  Bell, 
  Check, 
  AlertCircle, 
  TrendingDown, 
  TrendingUp, 
  Settings,
  X,
  Search
} from 'lucide-react';
import type { MochaUser, Notification, NotificationFilter } from '@/shared/types';

export default function NotificationCenter() {
  const { user } = useAuth();
  const typedUser = user as MochaUser | null;
  
  // State management
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<NotificationFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNotifications, setSelectedNotifications] = useState<number[]>([]);
  const [actionLoading, setActionLoading] = useState(false);

  // Load notifications on mount and filter change
  useEffect(() => {
    if (typedUser) {
      loadNotifications();
    }
  }, [typedUser, filter]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery) {
        filterNotifications();
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      
      if (filter !== 'all') {
        if (filter === 'unread') {
          params.set('unread', 'true');
        } else {
          params.set('type', filter);
        }
      }

      const response = await fetch(`/api/notifications?${params}`);
      if (response.ok) {
        const data = await response.json();
        setNotifications(data);
      } else {
        throw new Error('Failed to load notifications');
      }
    } catch (error) {
      console.error('Failed to load notifications:', error);
      setError('Failed to load notifications');
    } finally {
      setLoading(false);
    }
  };

  const filterNotifications = useCallback(() => {
    // Client-side filtering for search
    // In a real app, this would be done server-side for better performance
    return notifications.filter(notification => {
      const query = searchQuery.toLowerCase();
      return (
        notification.message.toLowerCase().includes(query) ||
        notification.match_details?.home_team.toLowerCase().includes(query) ||
        notification.match_details?.away_team.toLowerCase().includes(query) ||
        notification.match_details?.league.toLowerCase().includes(query)
      );
    });
  }, [notifications, searchQuery]);

  const markAsRead = async (notificationIds: number[]) => {
    setActionLoading(true);
    try {
      const promises = notificationIds.map(id =>
        fetch(`/api/notifications/${id}/read`, {
          method: 'PUT'
        })
      );
      
      await Promise.all(promises);
      
      setNotifications(prev => prev.map(n => 
        notificationIds.includes(n.id) ? { ...n, is_read: true } : n
      ));
      setSelectedNotifications([]);
    } catch (error) {
      console.error('Failed to mark notifications as read:', error);
      setError('Failed to update notifications');
    } finally {
      setActionLoading(false);
    }
  };

  const markAsUnread = async (notificationIds: number[]) => {
    setActionLoading(true);
    try {
      const promises = notificationIds.map(id =>
        fetch(`/api/notifications/${id}/unread`, {
          method: 'PUT'
        })
      );
      
      await Promise.all(promises);
      
      setNotifications(prev => prev.map(n => 
        notificationIds.includes(n.id) ? { ...n, is_read: false } : n
      ));
      setSelectedNotifications([]);
    } catch (error) {
      console.error('Failed to mark notifications as unread:', error);
      setError('Failed to update notifications');
    } finally {
      setActionLoading(false);
    }
  };

  const deleteNotifications = async (notificationIds: number[]) => {
    if (!confirm('Are you sure you want to delete the selected notifications?')) return;
    
    setActionLoading(true);
    try {
      await fetch('/api/notifications', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notification_ids: notificationIds })
      });
      
      setNotifications(prev => prev.filter(n => !notificationIds.includes(n.id)));
      setSelectedNotifications([]);
    } catch (error) {
      console.error('Failed to delete notifications:', error);
      setError('Failed to delete notifications');
    } finally {
      setActionLoading(false);
    }
  };

  const toggleNotificationSelection = (id: number) => {
    setSelectedNotifications(prev => 
      prev.includes(id) 
        ? prev.filter(nId => nId !== id)
        : [...prev, id]
    );
  };

  const selectAllVisible = () => {
    const visibleIds = filteredNotifications.map(n => n.id);
    setSelectedNotifications(visibleIds);
  };

  const clearSelection = () => {
    setSelectedNotifications([]);
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`;
    if (diffMinutes < 10080) return `${Math.floor(diffMinutes / 1440)}d ago`;
    return date.toLocaleDateString('en-GB');
  };

  const getNotificationIcon = (type: string) => {
    const icons = {
      availability: Bell,
      price_drop: TrendingDown,
      high_demand: TrendingUp,
      system: Settings
    };
    return icons[type as keyof typeof icons] || AlertCircle;
  };

  const getNotificationColor = (type: string, isRead: boolean) => {
    const alpha = isRead ? '50' : '100';
    const colors = {
      availability: `text-emerald-600 bg-emerald-${alpha}`,
      price_drop: `text-green-600 bg-green-${alpha}`,
      high_demand: `text-red-600 bg-red-${alpha}`,
      system: `text-blue-600 bg-blue-${alpha}`
    };
    return colors[type as keyof typeof colors] || `text-grey-600 bg-grey-${alpha}`;
  };

  const filters: { id: NotificationFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: notifications.length },
    { id: 'unread', label: 'Unread', count: notifications.filter(n => !n.is_read).length },
    { id: 'availability', label: 'Availability', count: notifications.filter(n => n.alert_type === 'availability').length },
    { id: 'price_drop', label: 'Price Drops', count: notifications.filter(n => n.alert_type === 'price_drop').length },
    { id: 'high_demand', label: 'High Demand', count: notifications.filter(n => n.alert_type === 'high_demand').length },
    { id: 'system', label: 'System', count: notifications.filter(n => n.alert_type === 'system').length }
  ];

  const filteredNotifications = searchQuery ? filterNotifications() : notifications;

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
          <h2 className="text-2xl font-bold text-grey-900">Notifications</h2>
          <p className="text-grey-600 mt-1">
            Stay updated with ticket availability and price changes
          </p>
        </div>
        
        {selectedNotifications.length > 0 && (
          <div className="flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
            <span className="text-sm text-blue-700 font-medium">
              {selectedNotifications.length} selected
            </span>
            <div className="flex space-x-1">
              <button
                onClick={() => markAsRead(selectedNotifications)}
                disabled={actionLoading}
                className="px-2 py-1 text-xs text-emerald-600 bg-emerald-50 rounded hover:bg-emerald-100 transition-colors disabled:opacity-50"
              >
                Mark Read
              </button>
              <button
                onClick={() => markAsUnread(selectedNotifications)}
                disabled={actionLoading}
                className="px-2 py-1 text-xs text-blue-600 bg-blue-50 rounded hover:bg-blue-100 transition-colors disabled:opacity-50"
              >
                Mark Unread
              </button>
              <button
                onClick={() => deleteNotifications(selectedNotifications)}
                disabled={actionLoading}
                className="px-2 py-1 text-xs text-red-600 bg-red-50 rounded hover:bg-red-100 transition-colors disabled:opacity-50"
              >
                Delete
              </button>
              <button
                onClick={clearSelection}
                className="px-2 py-1 text-xs text-grey-600 bg-grey-50 rounded hover:bg-grey-100 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
          <AlertCircle className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-sm font-medium text-red-800">Error</h3>
            <p className="text-sm text-red-700 mt-1">{error}</p>
          </div>
          <button
            onClick={() => setError(null)}
            className="text-red-400 hover:text-red-600 ml-4"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: notifications.length, icon: Bell, color: 'text-grey-600' },
          { label: 'Unread', value: notifications.filter(n => !n.is_read).length, icon: AlertCircle, color: 'text-emerald-600' },
          { label: 'Price Drops', value: notifications.filter(n => n.alert_type === 'price_drop').length, icon: TrendingDown, color: 'text-green-600' },
          { label: 'High Demand', value: notifications.filter(n => n.alert_type === 'high_demand').length, icon: TrendingUp, color: 'text-red-600' }
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-4 border border-grey-100 shadow-sm">
              <div className="flex items-center">
                <Icon className={`h-5 w-5 ${stat.color} mr-3`} />
                <div>
                  <p className="text-2xl font-bold text-grey-900">{stat.value}</p>
                  <p className="text-sm text-grey-600">{stat.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search and Filters */}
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
                placeholder="Search notifications..."
                className="w-full pl-10 pr-4 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
            
            {/* Quick Actions */}
            <div className="flex space-x-2">
              {selectedNotifications.length === 0 && (
                <>
                  <button
                    onClick={selectedNotifications.length === filteredNotifications.length ? clearSelection : selectAllVisible}
                    className="px-3 py-2 text-sm text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors"
                  >
                    {selectedNotifications.length === filteredNotifications.length ? 'Deselect All' : 'Select All'}
                  </button>
                  
                  <button
                    onClick={() => markAsRead(filteredNotifications.filter(n => !n.is_read).map(n => n.id))}
                    className="px-3 py-2 text-sm text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    Mark All Read
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="px-4 py-3 bg-grey-50">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === f.id
                    ? 'bg-emerald-600 text-white'
                    : 'text-grey-600 hover:text-grey-900 hover:bg-grey-100'
                }`}
              >
                {f.label}
                {f.count > 0 && (
                  <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                    filter === f.id
                      ? 'bg-white/20 text-white'
                      : 'bg-grey-200 text-grey-600'
                  }`}>
                    {f.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-2">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-grey-200">
            <Bell className="h-12 w-12 text-grey-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-grey-900 mb-2">No notifications</h3>
            <p className="text-grey-600">
              {filter === 'all' 
                ? "You don't have any notifications yet" 
                : `No ${filter.replace('_', ' ')} notifications found`
              }
            </p>
          </div>
        ) : (
          filteredNotifications.map((notification) => {
            const NotificationIcon = getNotificationIcon(notification.alert_type);
            const isSelected = selectedNotifications.includes(notification.id);
            
            return (
              <article
                key={notification.id}
                className={`bg-white rounded-xl border transition-all cursor-pointer group ${
                  isSelected 
                    ? 'border-emerald-500 bg-emerald-50' 
                    : notification.is_read 
                      ? 'border-grey-100 hover:border-grey-200' 
                      : 'border-blue-200 bg-blue-50/50 hover:bg-blue-50'
                } ${notification.is_read ? '' : 'shadow-sm'}`}
                onClick={() => toggleNotificationSelection(notification.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && toggleNotificationSelection(notification.id)}
                aria-label={`Notification: ${notification.message}`}
              >
                <div className="p-4">
                  <div className="flex items-start space-x-4">
                    {/* Selection Checkbox */}
                    <div className="pt-1">
                      <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${
                        isSelected 
                          ? 'bg-emerald-600 border-emerald-600' 
                          : 'border-grey-300 group-hover:border-grey-400'
                      }`}>
                        {isSelected && <Check className="h-3 w-3 text-white" />}
                      </div>
                    </div>

                    {/* Icon */}
                    <div className={`p-2 rounded-lg ${getNotificationColor(notification.alert_type, notification.is_read)}`}>
                      <NotificationIcon className="h-4 w-4" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className={`text-sm ${
                            notification.is_read ? 'text-grey-900' : 'font-medium text-grey-900'
                          }`}>
                            {notification.message}
                          </p>
                          
                          {notification.match_details && (
                            <div className="mt-1 text-sm text-grey-600">
                              <span className="font-medium">
                                {notification.match_details.home_team} vs {notification.match_details.away_team}
                              </span>
                              <span className="mx-2">•</span>
                              <span>{notification.match_details.league}</span>
                              <span className="mx-2">•</span>
                              <time dateTime={notification.match_details.match_date}>
                                {new Date(notification.match_details.match_date).toLocaleDateString('en-GB')}
                              </time>
                            </div>
                          )}
                          
                          {notification.price_threshold && (
                            <div className="mt-1 text-sm text-green-600 font-medium">
                              Target price: £{notification.price_threshold}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-2 ml-4">
                          <time className="text-xs text-grey-500">
                            {formatTime(notification.sent_at)}
                          </time>
                          
                          {!notification.is_read && (
                            <div className="w-2 h-2 bg-blue-600 rounded-full" aria-label="Unread"></div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Load More Button */}
      {filteredNotifications.length >= 20 && (
        <div className="text-center pt-4">
          <button
            onClick={loadNotifications}
            className="px-6 py-2 text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            Load More Notifications
          </button>
        </div>
      )}
    </div>
  );
}

// Notification toast component for real-time notifications
export function NotificationToast({ 
  notification, 
  onClose 
}: { 
  notification: Notification; 
  onClose: () => void;
}) {
  const NotificationIcon = notification.alert_type === 'availability' ? Bell :
    notification.alert_type === 'price_drop' ? TrendingDown :
    notification.alert_type === 'high_demand' ? TrendingUp : Settings;

  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="max-w-sm w-full bg-white shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden">
      <div className="p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <NotificationIcon className="h-6 w-6 text-emerald-600" />
          </div>
          <div className="ml-3 w-0 flex-1 pt-0.5">
            <p className="text-sm font-medium text-grey-900">
              {notification.alert_type === 'availability' && 'Tickets Available!'}
              {notification.alert_type === 'price_drop' && 'Price Drop Alert!'}
              {notification.alert_type === 'high_demand' && 'High Demand Match!'}
              {notification.alert_type === 'system' && 'System Notification'}
            </p>
            <p className="mt-1 text-sm text-grey-500">
              {notification.message}
            </p>
            {notification.match_details && (
              <p className="mt-1 text-xs text-grey-400">
                {notification.match_details.home_team} vs {notification.match_details.away_team}
              </p>
            )}
          </div>
          <div className="ml-4 flex-shrink-0 flex">
            <button
              className="bg-white rounded-md inline-flex text-grey-400 hover:text-grey-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
              onClick={onClose}
            >
              <span className="sr-only">Close</span>
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
