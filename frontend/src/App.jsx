import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './auth/AuthContext';
import Navigation from './components/Navigation';
import ProtectedRoute from './components/ProtectedRoute';
import RoleRoute from './components/RoleRoute';
import StudiosPage from './pages/StudiosPage';
import BookingCreatePage from './pages/BookingCreatePage';
import BookingsPage from './pages/BookingsPage';
import AdminStudiosPage from './pages/AdminStudiosPage';
import AdminTimeSlotsPage from './pages/AdminTimeSlotsPage';
import LoginPage from './pages/LoginPage';

function App() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="container">
      <Navigation />
      <main className="page-shell">
        <Routes>
          <Route path="/login" element={<Navigate to="/studios" replace />} />
          <Route
            path="/studios"
            element={
              <ProtectedRoute>
                <StudiosPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookings/new"
            element={
              <ProtectedRoute>
                <BookingCreatePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookings"
            element={
              <ProtectedRoute>
                <BookingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/studios"
            element={
              <RoleRoute roles={['ADMIN']}>
                <AdminStudiosPage />
              </RoleRoute>
            }
          />
          <Route
            path="/admin/timeslots"
            element={
              <RoleRoute roles={['ADMIN']}>
                <AdminTimeSlotsPage />
              </RoleRoute>
            }
          />
          <Route path="*" element={<Navigate to="/studios" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
