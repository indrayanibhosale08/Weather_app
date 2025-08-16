// src/App.jsx - CORRECTED
import React, { useContext } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

import WeatherPage from './pages/WeatherPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import Navbar from './components/Navbar';

// This is the full implementation for ProtectedRoute
const ProtectedRoute = () => {
  const { token } = useContext(AuthContext);
  // If there's a token, render the child routes (the <Outlet />); otherwise, navigate to login
  return token ? <Outlet /> : <Navigate to="/login" />;
};

// This is the full implementation for PublicRoute
const PublicRoute = () => {
    const { token } = useContext(AuthContext);
    // If there's NO token, render the child routes; otherwise, navigate to the dashboard
    return !token ? <Outlet /> : <Navigate to="/dashboard" />;
};

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<WeatherPage />} />
        
        <Route element={<PublicRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;