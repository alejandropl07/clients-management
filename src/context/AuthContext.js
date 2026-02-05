import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userid = localStorage.getItem('userid');
    const username = localStorage.getItem('username');

    if (token && userid && username) {
      setUser({
        token,
        userid,
        username,
      });
    }
    setLoading(false);
  }, []);

  const login = (token, userid, username) => {
    localStorage.setItem('token', token);
    localStorage.setItem('userid', userid);
    localStorage.setItem('username', username);
    setUser({ token, userid, username });
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userid');
    localStorage.removeItem('username');
    localStorage.removeItem('rememberUsername');
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

