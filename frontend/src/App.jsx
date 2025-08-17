import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// REASON: Importing all page and component files needed for routing.
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserDashboard from './pages/UserDashboard';
import DashboardHome from './pages/DashboardHome';
import ChartsPage from './pages/ChartsPage';
import ThreeDChartPage from './pages/ThreeDChartPage';
import HistoryPage from './pages/HistoryPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboard from './pages/AdminDashboard';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    // REASON: The Router component enables client-side routing.
    <Router>
      {/* REASON: This component allows you to show pop-up notifications anywhere in the app. */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      {/* REASON: The Routes component is where you define all the possible routes for your application. */}
      <Routes>
        {/* --- Public Routes --- */}
        {/* REASON: These routes are accessible to anyone, even if they are not logged in. */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* --- Private User Dashboard Routes --- */}
        <Route path="/dashboard" element={<PrivateRoute />}>
          <Route path="" element={<UserDashboard />}>
            <Route index element={<DashboardHome />} />
            <Route path="charts" element={<ChartsPage />} />
            <Route path="3d-chart" element={<ThreeDChartPage />} />
            <Route path="history" element={<HistoryPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Route>

        {/* --- ✅ NEW: Private Admin Routes --- */}
        {/* This route group is only accessible to authenticated admins */}
        <Route path="/admin" element={<AdminRoute />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          {/* You can add more admin-only routes here later */}
          {/* e.g., <Route path="users" element={<ManageUsersPage />} /> */}
        </Route>

        {/* --- Fallback Route --- */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;