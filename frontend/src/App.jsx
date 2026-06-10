import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import StagePage from './pages/StagePage';
import LessonPage from './pages/LessonPage';
import ChallengePage from './pages/ChallengePage';
import SideQuestPage from './pages/SideQuestPage';
import ProfilePage from './pages/ProfilePage';
import ForumPage from './pages/ForumPage';
import ForumNewPost from './pages/ForumNewPost';
import ForumPostPage from './pages/ForumPostPage';
import CoursePage from './pages/CoursePage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminForum from './pages/admin/AdminForum';
import AdminAnnounce from './pages/admin/AdminAnnounce';
import Navbar from './components/layout/Navbar';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
  return user ? children : <Navigate to="/auth" />;
}

function AppRoutes() {
  const { user } = useAuth();
  const isAdmin = user?.is_admin;

  return (
    <>
      <div className="crt-scanline" />
      {user && !isAdmin && <Navbar />}
      <Routes>
        {/* Home always shows landing page — logged-in users see a "Go to Dashboard" button */}
        <Route path="/"       element={<LandingPage />} />
        <Route path="/auth"   element={user ? <Navigate to="/dashboard" /> : <AuthPage />} />

        {/* Game routes */}
        <Route path="/dashboard"                        element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/stage/:stageId"                   element={<ProtectedRoute><StagePage /></ProtectedRoute>} />
        <Route path="/stage/:stageId/lesson/:lessonIdx" element={<ProtectedRoute><LessonPage /></ProtectedRoute>} />
        <Route path="/challenge/:challengeId"           element={<ProtectedRoute><ChallengePage /></ProtectedRoute>} />
        <Route path="/quest/:questId"                   element={<ProtectedRoute><SideQuestPage /></ProtectedRoute>} />
        <Route path="/profile"                          element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="/courses"                          element={<ProtectedRoute><CoursePage /></ProtectedRoute>} />
        <Route path="/forum"                            element={<ProtectedRoute><ForumPage /></ProtectedRoute>} />
        <Route path="/forum/new"                        element={<ProtectedRoute><ForumNewPost /></ProtectedRoute>} />
        <Route path="/forum/post/:postId"               element={<ProtectedRoute><ForumPostPage /></ProtectedRoute>} />

        {/* Admin routes — nested under AdminLayout */}
        <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
          <Route index      element={<AdminDashboard />} />
          <Route path="users"    element={<AdminUsers />} />
          <Route path="forum"    element={<AdminForum />} />
          <Route path="announce" element={<AdminAnnounce />} />
        </Route>
      </Routes>
      <Toaster position="bottom-right" toastOptions={{
        style: { background: '#1e2a3a', color: '#e0e7ff', border: '1px solid #334155', fontFamily: 'monospace' }
      }} />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
