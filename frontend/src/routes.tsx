import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppShell } from './app/AppShell';
import { AdminFirewallGuard } from './security/AdminFirewallGuard';
import { UserAuthGuard } from './security/UserAuthGuard';
import { ErrorBoundary } from './components/ui/ErrorBoundary';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const SolveMathPage = lazy(() => import('./pages/SolveMathPage').then((m) => ({ default: m.SolveMathPage })));
const AskPage = lazy(() => import('./pages/AskPage').then((m) => ({ default: m.AskPage })));
const GraphSoundPage = lazy(() => import('./pages/GraphSoundPage').then((m) => ({ default: m.GraphSoundPage })));
const FlashcardsPage = lazy(() => import('./pages/FlashcardsPage').then((m) => ({ default: m.FlashcardsPage })));
const VoiceLearningPage = lazy(() => import('./pages/VoiceLearningPage').then((m) => ({ default: m.VoiceLearningPage })));
const HistoryPage = lazy(() => import('./pages/HistoryPage').then((m) => ({ default: m.HistoryPage })));
const SettingsPage = lazy(() => import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })));
const PDFScannerPage = lazy(() => import('./pages/PDFScannerPage').then((m) => ({ default: m.PDFScannerPage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const NewsPage = lazy(() => import('./pages/NewsPage').then((m) => ({ default: m.NewsPage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage })));
const IndiaMapPage = lazy(() => import('./pages/IndiaMapPage').then((m) => ({ default: m.IndiaMapPage })));
const StudyPlannerPage = lazy(() => import('./pages/StudyPlannerPage').then((m) => ({ default: m.StudyPlannerPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

const RouteLoadingFallback: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    style={{
      minHeight: '50vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem',
      color: 'var(--text-secondary)',
      fontSize: '0.9rem',
    }}
  >
    <div
      aria-hidden="true"
      style={{
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        border: '2px solid var(--border-medium)',
        borderTopColor: 'var(--accent-primary)',
        animation: 'spin 0.8s linear infinite',
      }}
    />
    <span>Loading workspace...</span>
  </div>
);

export const AppRoutes: React.FC = () => {
  return (
    <ErrorBoundary>
      <Suspense fallback={<RouteLoadingFallback />}>
        <Routes>
          {/* Public User Authentication Route */}
          <Route path="/login" element={<LoginPage />} />

          {/* Decoupled High-Security Admin Authentication Gateway */}
          <Route path="/admin-login" element={<AdminLoginPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Isolated Protected Admin Console: Completely decoupled from public AppShell */}
          <Route
            path="/admin"
            element={
              <AdminFirewallGuard>
                <AdminPage />
              </AdminFirewallGuard>
            }
          />
          <Route
            path="/admin/*"
            element={
              <AdminFirewallGuard>
                <AdminPage />
              </AdminFirewallGuard>
            }
          />

          {/* Protected Academic Application Shell (Enforces Authentication) */}
          <Route
            path="/"
            element={
              <UserAuthGuard>
                <AppShell />
              </UserAuthGuard>
            }
          >
            <Route index element={<HomePage />} />
            <Route path="solve" element={<SolveMathPage />} />
            <Route path="ask" element={<AskPage />} />
            <Route path="scan" element={<PDFScannerPage />} />
            <Route path="graph" element={<GraphSoundPage />} />
            <Route path="india-map" element={<IndiaMapPage />} />
            <Route path="map" element={<IndiaMapPage />} />
            <Route path="flashcards" element={<FlashcardsPage />} />
            <Route path="voice-learning" element={<VoiceLearningPage />} />
            <Route path="news" element={<NewsPage />} />
            <Route path="current-affairs" element={<NewsPage />} />
            <Route path="history" element={<HistoryPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="planner" element={<StudyPlannerPage />} />
            <Route path="study-planner" element={<StudyPlannerPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
};
