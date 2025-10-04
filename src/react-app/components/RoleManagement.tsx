import { useState, useEffect } from 'react';
import { Crown, Plus, Edit3, Trash2, Check, X, Shield } from 'lucide-react';

interface Role {
  id: number;
  name: string;
  description: string;
  permissions: string;
  is_active: boolean;
  created_at: string;
}

export default function RoleManagement() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingRole, setEditingRole] = useState<number | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    permissions: ''
  });

  useEffect(() => {
    loadRoles();
  }, []);

  const loadRoles = async () => {
    try {
      const response = await fetch('/api/admin/roles');
      const data = await response.json();
      setRoles(data);
    } catch (error) {
      console.error('Failed to load roles:', error);
    } finally {
      setLoading(false);
    }
  };

  const createRole = async () => {
    try {
      const response = await fetch('/api/admin/roles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        loadRoles();
        setShowCreateForm(false);
        resetForm();
      }
    } catch (error) {
      console.error('Failed to create role:', error);
    }
  };

  const updateRole = async (roleId: number) => {
    try {
      const response = await fetch(`/api/admin/roles/${roleId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        loadRoles();
        setEditingRole(null);
        resetForm();
      }
    } catch (error) {
      console.error('Failed to update role:', error);
    }
  };

  const deleteRole = async (roleId: number) => {
    if (!confirm('Are you sure you want to delete this role?')) return;
    
    try {
      const response = await fetch(`/api/admin/roles/${roleId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        loadRoles();
      }
    } catch (error) {
      console.error('Failed to delete role:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      permissions: ''
    });
  };

  const startEdit = (role: Role) => {
    setFormData({
      name: role.name,
      description: role.description,
      permissions: role.permissions
    });
    setEditingRole(role.id);
  };

  const formatPermissions = (permissions: string) => {
    if (permissions === 'ALL') return 'All Permissions';
    return permissions.split(',').map(p => p.replace('_', ' ')).join(', ');
  };

  const getRoleColor = (roleName: string) => {
    switch (roleName.toLowerCase()) {
      case 'admin':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'manager':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'agent':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'scraper':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-grey-100 text-grey-800 border-grey-200';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-grey-200 rounded w-1/4"></div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-16 bg-grey-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-grey-900 flex items-center">
          <Crown className="h-6 w-6 mr-3 text-blue-600" />
          Role Management
        </h2>
        
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Role
        </button>
      </div>

      {/* Create Role Form */}
      {showCreateForm && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-medium text-blue-900 mb-4">Create New Role</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-grey-700 mb-1">Role Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Manager"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-grey-700 mb-1">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Role description and responsibilities..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-grey-700 mb-1">Permissions</label>
              <input
                type="text"
                value={formData.permissions}
                onChange={(e) => setFormData(prev => ({ ...prev, permissions: e.target.value }))}
                className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., MANAGE_MATCHES,CREATE_ALERTS or ALL"
              />
              <p className="text-xs text-grey-500 mt-1">
                Use 'ALL' for full access or comma-separated permissions
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 mt-4">
            <button
              onClick={createRole}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
            >
              <Check className="h-4 w-4 mr-2" />
              Create Role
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

      {/* Roles List */}
      <div className="space-y-4">
        {roles.map((role) => (
          <div key={role.id} className="p-4 border border-grey-200 rounded-lg">
            {editingRole === role.id ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-grey-700 mb-1">Role Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-grey-700 mb-1">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-grey-700 mb-1">Permissions</label>
                  <input
                    type="text"
                    value={formData.permissions}
                    onChange={(e) => setFormData(prev => ({ ...prev, permissions: e.target.value }))}
                    className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => updateRole(role.id)}
                    className="inline-flex items-center px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700"
                  >
                    <Check className="h-4 w-4 mr-1" />
                    Save
                  </button>
                  
                  <button
                    onClick={() => {
                      setEditingRole(null);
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
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getRoleColor(role.name)}`}>
                      <Shield className="h-3 w-3 mr-1" />
                      {role.name}
                    </span>
                    
                    {!role.is_active && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-grey-100 text-grey-800">
                        Inactive
                      </span>
                    )}
                  </div>
                  
                  <p className="text-sm text-grey-700 mb-1">{role.description}</p>
                  
                  <p className="text-xs text-grey-500">
                    Permissions: {formatPermissions(role.permissions)}
                  </p>
                  
                  <p className="text-xs text-grey-500">
                    Created: {new Date(role.created_at).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => startEdit(role)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    title="Edit role"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  
                  <button
                    onClick={() => deleteRole(role.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Delete role"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {roles.length === 0 && (
        <div className="text-center py-8">
          <Crown className="h-12 w-12 text-grey-300 mx-auto mb-3" />
          <p className="text-grey-600 mb-2">No roles defined yet</p>
          <p className="text-sm text-grey-500">Create your first role to start managing user permissions</p>
        </div>
      )}

      <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
        <h3 className="text-sm font-medium text-green-900 mb-2">Default Role Permissions</h3>
        <div className="text-xs text-green-700 space-y-1">
          <p>• <strong>ALL:</strong> Complete system access (Admin role)</p>
          <p>• <strong>MANAGE_USERS:</strong> User and role management</p>
          <p>• <strong>MANAGE_MATCHES:</strong> Create and edit matches</p>
          <p>• <strong>CREATE_ALERTS:</strong> Create ticket alerts</p>
          <p>• <strong>MANAGE_PREFERENCES:</strong> Update user preferences</p>
          <p>• <strong>VIEW_MATCHES:</strong> View match listings</p>
        </div>
      </div>
    </div>
  );
}
