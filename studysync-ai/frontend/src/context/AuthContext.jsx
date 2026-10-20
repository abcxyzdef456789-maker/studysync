// frontend/src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchFromApi, FALLBACK_STUDENT } from '../api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('studysync_user');
    return saved ? JSON.parse(saved) : FALLBACK_STUDENT;
  });
  const [token, setToken] = useState(() => localStorage.getItem('studysync_token') || 'demo_token_123');
  const [backendConnected, setBackendConnected] = useState(false);

  useEffect(() => {
    async function checkBackend() {
      const data = await fetchFromApi('/auth/me');
      if (data) {
        setUser(data);
        setBackendConnected(true);
      }
    }
    checkBackend();
  }, []);

  const login = async (email, password) => {
    const res = await fetchFromApi('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    if (res && res.user) {
      setUser(res.user);
      setToken(res.token);
      localStorage.setItem('studysync_user', JSON.stringify(res.user));
      localStorage.setItem('studysync_token', res.token);
      return true;
    }
    // Fallback login
    const demo = { ...FALLBACK_STUDENT, email };
    setUser(demo);
    localStorage.setItem('studysync_user', JSON.stringify(demo));
    return true;
  };

  const register = async (userData) => {
    const res = await fetchFromApi('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
    if (res && res.user) {
      setUser(res.user);
      setToken(res.token);
      localStorage.setItem('studysync_user', JSON.stringify(res.user));
      localStorage.setItem('studysync_token', res.token);
      return true;
    }
    const newUser = {
      ...FALLBACK_STUDENT,
      ...userData,
      id: `std_${Date.now()}`
    };
    setUser(newUser);
    localStorage.setItem('studysync_user', JSON.stringify(newUser));
    return true;
  };

  const updateProfile = async (profileData) => {
    const res = await fetchFromApi('/auth/update-profile', {
      method: 'POST',
      body: JSON.stringify(profileData)
    });
    const updated = res?.user ? res.user : { ...user, ...profileData };
    setUser(updated);
    localStorage.setItem('studysync_user', JSON.stringify(updated));
    return updated;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('studysync_user');
    localStorage.removeItem('studysync_token');
  };

  const resetToDemo = () => {
    setUser(FALLBACK_STUDENT);
    localStorage.setItem('studysync_user', JSON.stringify(FALLBACK_STUDENT));
  };

  return (
    <AuthContext.Provider value={{
      user,
      setUser,
      token,
      login,
      register,
      updateProfile,
      logout,
      resetToDemo,
      backendConnected
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
