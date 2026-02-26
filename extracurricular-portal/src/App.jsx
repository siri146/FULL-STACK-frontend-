import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./layouts/Navbar";
import SportsPage from "./pages/SportsPage";
import EventsPage from "./pages/EventsPage";
import ClubsPage from "./pages/ClubsPage";
import SearchPage from "./pages/SearchPage";
import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import ProfilePage from "./pages/ProfilePage";   // ✅ NEW
import { useAuth } from "./context/AuthContext";

// ProtectedRoute wrapper
function ProtectedRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />; // redirect if not logged in
  if (role && user.role !== role) return <Navigate to="/search" replace />; // block if wrong role
  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="p-6">
        <Routes>
          {/* Login */}
          <Route path="/" element={<LoginPage />} />

          {/* Student Pages */}
          <Route path="/sports" element={<SportsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/clubs" element={<ClubsPage />} />
          <Route path="/search" element={<SearchPage />} />

          {/* Admin Dashboard (protected) */}
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Profile Page (protected for any logged-in user) */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
