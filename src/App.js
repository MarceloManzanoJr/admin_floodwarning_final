import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LiveMonitor from './pages/LiveMonitor';
import Sensor from './pages/Sensor';
import UserAccounts from './pages/UserAccounts';
import UserPlus from './pages/UserPlus';
import Settings from './pages/Settings';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const saved = localStorage.getItem('floodAdminAuth');
      if (saved) {
        const { email } = JSON.parse(saved);
        if (email === 'Admin@gmail.com') setIsLoggedIn(true);
      }
    } catch (err) {}
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    navigate('/dashboard');
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem('floodAdminAuth');
    } catch (err) {}
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <Login onSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="app">
      <Header onLogout={handleLogout} />
      <div className="app-body">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/live-monitor" element={<LiveMonitor />} />
          <Route path="/sensor" element={<Sensor />} />
          <Route path="/user-accounts" element={<UserAccounts />} />
          <Route path="/user-plus" element={<UserPlus />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
