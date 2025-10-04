import { useState, useEffect } from 'react';
import { Users, UserPlus, Shield, Edit3, Trash2, Check, X } from 'lucide-react';

interface Role {
  id: number;
  name: string;
  description: string;
  permissions: string;
}

interface UserWithRole {
  user_id: string;
  role_name: string;
  description: string;
  permissions: string;
  assigned_at: string;
  is_active: boolean;
}

export default function UserManagement() {
  const [users, setUsers] = useState<UserWithRole[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<number | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [usersResponse, rolesResponse] = await Promise.all([
        fetch('/api/admin/users'),
        fetch('/api/admin/roles')
      ]);

      const [usersData, rolesData] = await Promise.all([
        usersResponse.json(),
        rolesResponse.json()
      ]);

      setUsers(usersData);
      setRoles(rolesData);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateUserRole = async (userId: string, roleId: number) => {
    try {
      await fetch(`/api/admin/users/${userId}/role`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roleId }),
      });
      
      loadData();
      setEditingUser(null);
      setSelectedRole(null);
    } catch (error) {
      console.error('Failed to update user role:', error);
    }
  };

  const removeUserRole = async (userId: string) => {
    try {
      await fetch(`/api/admin/users/${userId}/role`, {
        method: 'DELETE',
      });
      
      loadData();
    } catch (error) {
      console.error('Failed to remove user role:', error);
    }
  };

  const getRoleColor = (roleName: string) => {
    switch (roleName) {
      case 'admin':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'agent':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'scraper':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatPermissions = (permissions: string) => {
    if (permissions === 'ALL') return 'All Permissions';
    return permissions.split(',').map(p => p.replace('_', ' ')).join(', ');
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/4"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center">
          <Users className="h-6 w-6 mr-3 text-blue-600" />
          User Management
        </h2>
        
        <div className="text-sm text-gray-600">
          {users.length} users with assigned roles
        </div>
      </div>

      {users.length === 0 ? (
        <div className="text-center py-8">
          <UserPlus className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-600">No users with assigned roles yet</p>
          <p className="text-sm text-gray-500">Users will appear here once they sign in and are assigned roles</p>
        </div>
      ) : (
        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user.user_id}
              className={`p-4 rounded-lg border transition-all ${
                user.is_active ? 'border-gray-200 bg-white' : 'border-gray-100 bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <Shield className="h-8 w-8 text-gray-400" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {user.user_id}
                        </p>
                        {!user.is_active && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                            Inactive
                          </span>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getRoleColor(user.role_name)}`}>
                          {user.role_name}
                        </span>
                        
                        <p className="text-xs text-gray-500">
                          {formatPermissions(user.permissions)}
                        </p>
                      </div>
                      
                      <p className="text-xs text-gray-500 mt-1">
                        Assigned: {new Date(user.assigned_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {editingUser === user.user_id ? (
                    <div className="flex items-center space-x-2">
                      <select
                        value={selectedRole || ''}
                        onChange={(e) => setSelectedRole(parseInt(e.target.value))}
                        className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select Role</option>
                        {roles.map((role) => (
                          <option key={role.id} value={role.id}>
                            {role.name}
                          </option>
                        ))}
                      </select>
                      
                      <button
                        onClick={() => selectedRole && updateUserRole(user.user_id, selectedRole)}
                        disabled={!selectedRole}
                        className="p-1 text-green-600 hover:bg-green-50 rounded disabled:opacity-50"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      
                      <button
                        onClick={() => {
                          setEditingUser(null);
                          setSelectedRole(null);
                        }}
                        className="p-1 text-gray-400 hover:bg-gray-50 rounded"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setEditingUser(user.user_id)}
                        className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                        title="Edit role"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      
                      <button
                        onClick={() => removeUserRole(user.user_id)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                        title="Remove role"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="text-sm font-medium text-blue-900 mb-2">Role Assignment Process</h3>
        <div className="text-xs text-blue-700 space-y-1">
          <p>• Users appear here automatically after they sign in to TicketScout</p>
          <p>• New users have no role by default and can only view matches</p>
          <p>• Assign Manager role for content management privileges</p>
          <p>• Admin role grants full system access including user management</p>
        </div>
      </div>
    </div>
  );
}
