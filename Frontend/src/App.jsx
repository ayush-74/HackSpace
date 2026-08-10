import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';

import Layout from './components/Layout';
import { ProtectedRoute, AdminRoute, GuestRoute } from './components/RouteGuards';

import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Sheets from './pages/Sheets';
import SheetDetail from './pages/SheetDetail';
import Problems from './pages/Problems';
import Profile from './pages/Profile';
import Notes from './pages/Notes';
import InterviewExperiences from './pages/InterviewExperiences';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import AdminPanel from './pages/admin/AdminPanel';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Landing />} />
                <Route
                  path="/auth"
                  element={
                    <GuestRoute>
                      <Auth />
                    </GuestRoute>
                  }
                />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/sheets"
                  element={
                    <ProtectedRoute>
                      <Sheets />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/sheets/:sheetId"
                  element={
                    <ProtectedRoute>
                      <SheetDetail />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/problems"
                  element={
                    <ProtectedRoute>
                      <Problems />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/notes"
                  element={
                    <ProtectedRoute>
                      <Notes />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/interview-experiences"
                  element={
                    <ProtectedRoute>
                      <InterviewExperiences />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/*"
                  element={
                    <AdminRoute>
                      <AdminPanel />
                    </AdminRoute>
                  }
                />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  );
}
