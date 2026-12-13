import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api, setCsrfToken, onUnauthorized } from '../api/client';

const AuthContext = createContext(null);

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem('ag_admin_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const getStoredPermissions = () => {
  try {
    const raw = localStorage.getItem('ag_admin_permissions');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);
  const [permissions, setPermissions] = useState(getStoredPermissions);
  const [isLoading, setIsLoading] = useState(true);

  const checkSession = useCallback(async () => {
    try {
      const res = await api.get('/api/v1/auth/me');
      if (res?.data?.user) {
        setUser(res.data.user);
        setPermissions(res.data.permissions || []);
        try {
          localStorage.setItem('ag_admin_user', JSON.stringify(res.data.user));
          localStorage.setItem('ag_admin_permissions', JSON.stringify(res.data.permissions || []));
          if (res.data.csrf_token) {
            setCsrfToken(res.data.csrf_token);
          }
        } catch {}
      } else {
        setUser(null);
        setPermissions([]);
        try {
          localStorage.removeItem('ag_admin_user');
          localStorage.removeItem('ag_admin_permissions');
        } catch {}
      }
    } catch {
      setUser(null);
      setPermissions([]);
      try {
        localStorage.removeItem('ag_admin_user');
        localStorage.removeItem('ag_admin_permissions');
      } catch {}
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();

    // Register 401 unauthenticated handler
    onUnauthorized(() => {
      setUser(null);
      setPermissions([]);
      setCsrfToken(null);
      try {
        localStorage.removeItem('ag_admin_user');
        localStorage.removeItem('ag_admin_permissions');
      } catch {}
    });
  }, [checkSession]);

  const login = async (email, password) => {
    const res = await api.post('/api/v1/auth/login', { email, password });
    if (res?.data?.user) {
      const loggedUser = res.data.user;
      const loggedPermissions = res.data.permissions || [];
      setUser(loggedUser);
      setPermissions(loggedPermissions);

      try {
        localStorage.setItem('ag_admin_user', JSON.stringify(loggedUser));
        localStorage.setItem('ag_admin_permissions', JSON.stringify(loggedPermissions));
        if (res.data.csrf_token) {
          setCsrfToken(res.data.csrf_token);
        }
      } catch {}

      return loggedUser;
    }
    throw new Error('Invalid login response');
  };

  const logout = async () => {
    try {
      await api.post('/api/v1/auth/logout');
    } catch {
      // Ignore network errors during logout
    } finally {
      setUser(null);
      setPermissions([]);
      setCsrfToken(null);
      try {
        localStorage.removeItem('ag_admin_user');
        localStorage.removeItem('ag_admin_permissions');
      } catch {}
    }
  };

  const hasPermission = (permission) => {
    if (!user) return false;
    if (user.role === 'super_admin') return true;
    if (permissions.includes('*')) return true;
    return permissions.includes(permission);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        permissions,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        hasPermission,
        refreshSession: checkSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
