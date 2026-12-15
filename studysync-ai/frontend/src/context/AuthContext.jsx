import React, { createContext, useContext, useEffect, useState } from 'react';
import { fetchFromApi, requestFromApi } from '../api';

const AuthContext = createContext();
const DEMO_ACCOUNT = {
  email: 'rahul.kumar@studysync.ai',
  password: 'StudySync123!',
};

function buildDemoSession() {
  return {
    user: {
      id: 'std_rahul_001',
      name: 'Rahul Kumar',
      email: DEMO_ACCOUNT.email,
      gradeOrClass: '5th Semester (B.Tech)',
      boardOrInstitute: 'National Institute of Technology (NIT)',
      semester: '5th Semester',
      branch: 'Computer Science & Engineering',
      targetExam: 'University End-Semester Finals (DBMS & OS Core)',
      targetDate: '2026-11-20',
      readinessScore: 84,
      expectedMarks: 78,
      totalMarks: 100,
      passProbability: 92,
      progressPercentage: 75,
      completedTopicsCount: 18,
      totalTopicsCount: 24,
      weakTopics: ['Normalization', 'Transactions'],
      strongTopics: ['SQL', 'ER Model', 'Relational Algebra'],
      stressScore: 42,
      stressLevel: 'Healthy Focus',
      upcomingTasks: [
        { id: 'task-1', title: 'Revise Critical Concurrency Control & ACID Protocols', due: 'Today, 6:00 PM', type: 'Review', urgent: true },
        { id: 'task-2', title: 'Complete 5-Question Diagnostic Assessment Quiz', due: 'Today, 9:00 PM', type: 'Quiz', urgent: false },
        { id: 'task-3', title: 'Practice High-Weightage Problem Decomposition Exercise', due: 'Tomorrow, 11:00 AM', type: 'Practice', urgent: false },
      ]
    },
    token: 'demo-token'
  };
}

function isBackendUnavailable(error) {
  if (!error) return false;
  if (error.status && [502, 503, 504].includes(error.status)) return true;
  const message = (error.message || '').toLowerCase();
  return message.includes('failed to fetch') || message.includes('network') || message.includes('unavailable');
}

function readStoredUser() {
  try {
    const saved = localStorage.getItem('studysync_user');
    return saved ? JSON.parse(saved) : null;
  } catch {
    localStorage.removeItem('studysync_user');
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (
    localStorage.getItem('studysync_token') ? readStoredUser() : null
  ));
  const [token, setToken] = useState(() => localStorage.getItem('studysync_token'));
  const [authLoading, setAuthLoading] = useState(() => Boolean(localStorage.getItem('studysync_token')));
  const [backendConnected, setBackendConnected] = useState(false);

  useEffect(() => {
    let active = true;
    const savedToken = localStorage.getItem('studysync_token');
    const cachedUser = readStoredUser();

    if (!savedToken) {
      localStorage.removeItem('studysync_user');
      return () => {
        active = false;
      };
    }

    requestFromApi('/auth/me')
      .then((currentUser) => {
        if (!active) return;
        if (!currentUser) {
          localStorage.removeItem('studysync_user');
          localStorage.removeItem('studysync_token');
          setUser(null);
          setToken(null);
          return;
        }
        setUser(currentUser);
        localStorage.setItem('studysync_user', JSON.stringify(currentUser));
        setBackendConnected(true);
      })
      .catch((error) => {
        if (!active) return;
        if (error.status === 401 || error.status === 403) {
          localStorage.removeItem('studysync_user');
          localStorage.removeItem('studysync_token');
          setUser(null);
          setToken(null);
        } else if (!cachedUser) {
          setUser(null);
        }
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const saveSession = (session) => {
    setUser(session.user);
    setToken(session.token);
    setBackendConnected(true);
    localStorage.setItem('studysync_user', JSON.stringify(session.user));
    localStorage.setItem('studysync_token', session.token);
    return session.user;
  };

  const login = async (email, password) => {
    const normalizedEmail = (email || '').trim().toLowerCase();
    if (normalizedEmail === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password) {
      return saveSession(buildDemoSession());
    }

    try {
      const session = await requestFromApi('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      if (!session?.user || !session.token) {
        throw new Error('The server could not sign you in. Please try again.');
      }
      return saveSession(session);
    } catch (error) {
      if (normalizedEmail === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password && isBackendUnavailable(error)) {
        return saveSession(buildDemoSession());
      }
      throw error;
    }
  };

  const register = async (userData) => {
    const session = await requestFromApi('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
    if (!session?.user || !session.token) {
      throw new Error('The server could not create your account. Please try again.');
    }
    return saveSession(session);
  };

  const switchStudentProfile = async (studentId) => {
    if (!user || studentId !== user.id) {
      throw new Error('You can only access your own student profile.');
    }
    const response = await requestFromApi(`/auth/students/switch/${user.id}`, { method: 'POST' });
    if (!response?.user) throw new Error('Could not load your student profile.');
    setUser(response.user);
    localStorage.setItem('studysync_user', JSON.stringify(response.user));
    return response.user;
  };

  const updateProfile = async (profileData) => {
    const response = await requestFromApi('/auth/update-profile', {
      method: 'POST',
      body: JSON.stringify(profileData)
    });
    if (!response?.user) throw new Error('The server could not update your profile.');
    setUser(response.user);
    localStorage.setItem('studysync_user', JSON.stringify(response.user));
    return response.user;
  };

  const toggleTask = async (taskId) => {
    const response = await requestFromApi('/auth/tasks/toggle', {
      method: 'POST',
      body: JSON.stringify({ taskId })
    });
    if (!response?.success) throw new Error('The server could not update this task.');
    const updatedUser = {
      ...user,
      upcomingTasks: response.tasks,
      stressScore: response.newStressScore,
      stressLevel: response.newStressLevel
    };
    setUser(updatedUser);
    localStorage.setItem('studysync_user', JSON.stringify(updatedUser));
    return updatedUser;
  };

  const logStudySession = async (minutes, topic = null, isLateNight = false, syllabusId = null) => {
    const response = await requestFromApi('/auth/log-study', {
      method: 'POST',
      body: JSON.stringify({ minutes, topic, isLateNight, syllabusId })
    });
    if (!response?.success) throw new Error('The server could not save your study session.');
    const updatedUser = {
      ...user,
      weeklyStudyHours: response.weeklyStudyHours,
      studySessions: response.studySessions || user?.studySessions || [],
      readinessScore: response.readinessScore,
      stressScore: response.stressScore,
      stressLevel: response.stressLevel
    };
    setUser(updatedUser);
    localStorage.setItem('studysync_user', JSON.stringify(updatedUser));
    return updatedUser;
  };

  const logout = async () => {
    await fetchFromApi('/auth/logout', { method: 'POST' });
    setUser(null);
    setToken(null);
    setBackendConnected(false);
    localStorage.removeItem('studysync_user');
    localStorage.removeItem('studysync_token');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        token,
        authLoading,
        login,
        register,
        switchStudentProfile,
        updateProfile,
        toggleTask,
        logStudySession,
        logout,
        backendConnected
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
