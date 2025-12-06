import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import all pages
import { SplashLogin } from './SplashLogin';
import { HomeDashboard } from './HomeDashboard';
import { SlotBooking } from './SlotBooking';
import { Profile } from './Profile';
import { BookingHistory } from './BookingHistory';
import { ChargingStatus } from './ChargingStatus';
import { NotificationsCenter } from './NotificationsCenter';
import { QRCodeAccess } from './QRCodeAccess';
import { StatusCard } from './StatusCard';
import { SwapRequest } from './SwapRequest';
import { ThemeToggle } from './ThemeToggle';
import { BottomNavigation } from './BottomNavigation';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-[#1A202C] text-white pb-16">
        <Routes>
          {/* Root Route */}
          <Route
            path="/"
            element={
              isLoggedIn ? (
                <Navigate to="/home" />
              ) : (
                <SplashLogin onLogin={() => setIsLoggedIn(true)} />
              )
            }
          />

          {/* Main Routes */}
          <Route path="/home" element={<HomeDashboard />} />
          <Route path="/book" element={<SlotBooking />} />
          <Route path="/profile" element={<Profile />} />

          {/* Additional Routes */}
          <Route path="/history" element={<BookingHistory />} />
          <Route path="/charging" element={<ChargingStatus />} />
          <Route path="/notifications" element={<NotificationsCenter />} />
          <Route path="/qr" element={<QRCodeAccess />} />
          <Route path="/status-card" element={<StatusCard />} />
          <Route path="/swap-request" element={<SwapRequest />} />
          <Route path="/theme-toggle" element={<ThemeToggle />} />
        </Routes>

        {/* Persistent Bottom Navigation */}
        {isLoggedIn && <BottomNavigation />}
      </div>
    </Router>
  );
}

export default App;
