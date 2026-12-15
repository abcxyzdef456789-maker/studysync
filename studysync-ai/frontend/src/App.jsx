// frontend/src/App.jsx
import React, { lazy, Suspense, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CurriculumProvider } from './context/CurriculumContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

const HomePage = lazy(() => import('./pages/HomePage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const SyllabusUploadPage = lazy(() => import('./pages/SyllabusUploadPage'));
const AssessmentPage = lazy(() => import('./pages/AssessmentPage'));
const LearningDNAPage = lazy(() => import('./pages/LearningDNAPage'));
const RoadmapPage = lazy(() => import('./pages/RoadmapPage'));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'));
const PredictorPage = lazy(() => import('./pages/PredictorPage'));
const ParentTeacherDashboardPage = lazy(() => import('./pages/ParentTeacherDashboardPage'));
const LearningHubPage = lazy(() => import('./pages/LearningHubPage'));

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error('StudySync App ErrorBoundary caught error:', error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 text-white text-center">
          <div className="max-w-md w-full bg-slate-800/90 border border-slate-700 p-8 rounded-3xl shadow-2xl space-y-4">
            <div className="w-16 h-16 bg-red-500/20 text-red-400 rounded-2xl mx-auto flex items-center justify-center text-2xl font-bold">
              !
            </div>
            <h2 className="text-xl font-bold font-heading">Something went wrong</h2>
            <p className="text-xs text-slate-400">
              An unexpected render issue occurred. Your progress and data are safely saved.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  this.setState({ hasError: false });
                  window.location.href = `${import.meta.env.BASE_URL}dashboard`;
                }}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer transition shadow-md"
              >
                Go to Dashboard
              </button>
              <button
                onClick={() => window.location.reload()}
                className="w-full py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold text-xs cursor-pointer transition"
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function DashboardLayout({ children }) {
  const { user, authLoading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] text-slate-500" role="status">Loading your account…</div>;
  }
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Sidebar for desktop and mobile drawer */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Backdrop for mobile sidebar */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm lg:hidden"
        />
      )}
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Dashboard App Pages */}
      <Route
        path="/dashboard"
        element={
          <DashboardLayout>
            <DashboardPage />
          </DashboardLayout>
        }
      />
      <Route
        path="/upload-syllabus"
        element={
          <DashboardLayout>
            <SyllabusUploadPage />
          </DashboardLayout>
        }
      />
      <Route
        path="/assessment"
        element={
          <DashboardLayout>
            <AssessmentPage />
          </DashboardLayout>
        }
      />
      <Route
        path="/learning-dna"
        element={
          <DashboardLayout>
            <LearningDNAPage />
          </DashboardLayout>
        }
      />
      <Route
        path="/roadmap"
        element={
          <DashboardLayout>
            <RoadmapPage />
          </DashboardLayout>
        }
      />
      <Route
        path="/resources"
        element={
          <DashboardLayout>
            <ResourcesPage />
          </DashboardLayout>
        }
      />
      <Route
        path="/learn"
        element={
          <DashboardLayout>
            <LearningHubPage />
          </DashboardLayout>
        }
      />
      <Route
        path="/analytics"
        element={
          <DashboardLayout>
            <AnalyticsPage />
          </DashboardLayout>
        }
      />
      <Route
        path="/predictor"
        element={
          <DashboardLayout>
            <PredictorPage />
          </DashboardLayout>
        }
      />
      <Route
        path="/parent-teacher"
        element={
          <DashboardLayout>
            <ParentTeacherDashboardPage />
          </DashboardLayout>
        }
      />
      <Route path="/privacy" element={<Navigate to="/dashboard" replace />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <CurriculumProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] text-slate-500" role="status">Loading your study space…</div>}>
              <AppRoutes />
            </Suspense>
          </BrowserRouter>
        </CurriculumProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
