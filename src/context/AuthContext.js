import React, { createContext, useState, useContext, useEffect, useMemo, useCallback } from 'react';

const STORAGE_KEYS = {
  TOKEN: 'token',
  USER_ID: 'userid',
  USERNAME: 'username',
  REMEMBER_USERNAME: 'rememberUsername',
};

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de AuthProvider');
  }
  return context;
};

const getStoredUser = () => {
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
  const userid = localStorage.getItem(STORAGE_KEYS.USER_ID);
  const username = localStorage.getItem(STORAGE_KEYS.USERNAME);
  if (token && userid && username) {
    return { token, userid, username };
  }
  return null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(getStoredUser());
    setLoading(false);
  }, []);

  const login = useCallback((token, userid, username) => {
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    localStorage.setItem(STORAGE_KEYS.USER_ID, userid);
    localStorage.setItem(STORAGE_KEYS.USERNAME, username);
    setUser({ token, userid, username });
  }, []);

  const logout = useCallback(() => {
    Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      loading,
    }),
    [user, login, logout, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
