import React, { useState, useEffect } from 'react';
import { api } from '../../api/client';
import { useNotification } from '../../context/NotificationContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { ShieldCheck, Lock, Users, Check, AlertCircle } from 'lucide-react';

export default function RolesPermissionsPage() {
  const [roles, setRoles] = useState([]);
  const [permissionGroups, setPermissionGroups] = useState({});
  const [selectedRole, setSelectedRole] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const { showError } = useNotification();

  const fetchRolesData = async () => {
    setIsLoading(true);
    try {
      const [rolesRes, permsRes] = await Promise.all([
        api.get('/api/v1/admin/roles'),
        api.get('/api/v1/admin/permissions'),
      ]);
      const rolesList = rolesRes?.data || [];
      setRoles(rolesList);
      setPermissionGroups(permsRes?.data?.categories || {});
      if (rolesList.length > 0) {
        setSelectedRole(rolesList[0]);
      }
    } catch (err) {
      showError(err.message || 'Failed to load roles and permissions');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRolesData();
  }, []);

  return (
    <div className="ag-page-container">
      <div className="ag-page-header">
        <div>
          <h1 className="ag-page-title">Roles & Access Permissions</h1>
          <p className="ag-page-subtitle">
            Enterprise RBAC hierarchy enforcing strict segregation of duties between CMS editorial teams and accredited VVB carbon validation personnel.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
        {/* Role Navigation List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {roles.map((r) => {
            const isSelected = selectedRole?.id === r.id;
            return (
              <div
                key={r.id}
                onClick={() => setSelectedRole(r)}
                style={{
                  padding: '1rem',
                  borderRadius: 8,
                  cursor: 'pointer',
                  border: isSelected ? '2px solid #158F4D' : '1px solid #E7ECE8',
                  background: isSelected ? '#F0FDF4' : '#FFF',
                  transition: 'all 0.15s ease',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontWeight: 600, color: isSelected ? '#158F4D' : '#172A22' }}>
                    {r.name}
                  </div>
                  <Badge variant="neutral">
                    {r.user_count} {r.user_count === 1 ? 'user' : 'users'}
                  </Badge>
                </div>
                <div style={{ fontSize: '0.78rem', color: '#78857E', marginTop: '0.4rem', lineHeight: 1.4 }}>
                  {r.description}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Role Permissions Matrix */}
        {selectedRole && (
          <div className="ag-card" style={{ padding: '1.75rem', background: '#FFF', borderRadius: 10, border: '1px solid #E7ECE8' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #E7ECE8', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <ShieldCheck size={24} color="#158F4D" />
                  <h2 style={{ margin: 0, fontSize: '1.3rem', color: '#172A22' }}>{selectedRole.name}</h2>
                </div>
                <p style={{ margin: '0.4rem 0 0 0', color: '#78857E', fontSize: '0.9rem' }}>
                  {selectedRole.description}
                </p>
              </div>
              <Badge variant="success">
                {selectedRole.permissions?.length || 0} Permissions Granted
              </Badge>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {Object.entries(permissionGroups).map(([groupName, groupPerms]) => (
                <div key={groupName}>
                  <h4 style={{ margin: '0 0 0.75rem 0', fontSize: '0.95rem', fontWeight: 600, color: '#172A22', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {groupName}
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '0.6rem' }}>
                    {groupPerms.map((perm) => {
                      const hasPerm = (selectedRole.permissions || []).includes(perm);
                      return (
                        <div
                          key={perm}
                          style={{
                            padding: '0.6rem 0.75rem',
                            borderRadius: 6,
                            background: hasPerm ? '#F0FDF4' : '#F8FAFC',
                            border: hasPerm ? '1px solid #BBF7D0' : '1px solid #E2E8F0',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.6rem',
                            fontSize: '0.82rem',
                            color: hasPerm ? '#166534' : '#94A3B8',
                          }}
                        >
                          {hasPerm ? (
                            <Check size={15} color="#158F4D" style={{ flexShrink: 0 }} />
                          ) : (
                            <Lock size={13} color="#CBD5E1" style={{ flexShrink: 0 }} />
                          )}
                          <span style={{ fontFamily: 'monospace' }}>{perm}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

