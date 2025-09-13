import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store/auth';

// Layout Components
import { Sidebar } from '@/components/layout/Sidebar';
import { LoginPage } from '@/components/apps/LoginPage';

// Citizen App Components
import { CitizenDashboard } from '@/components/apps/citizen/CitizenDashboard';
import { WasteScanner } from '@/components/apps/citizen/WasteScanner';
import { GreenTokensWallet } from '@/components/apps/citizen/GreenTokensWallet';

// Admin App Components
import { AdminDashboard } from '@/components/apps/admin/AdminDashboard';

// Worker App Components
import { WorkerDashboard } from '@/components/apps/worker/WorkerDashboard';

// Champion App Components
import { ChampionDashboard } from '@/components/apps/champion/ChampionDashboard';

function App() {
  const { isAuthenticated, user } = useAuthStore();
  const [activeView, setActiveView] = useState('dashboard');

  if (!isAuthenticated || !user) {
    return <LoginPage />;
  }

  const renderContent = () => {
    // Citizen App Views
    if (user.role === 'citizen') {
      switch (activeView) {
        case 'scanner':
          return <WasteScanner />;
        case 'wallet':
          return <GreenTokensWallet />;
        case 'report':
          return <div className="p-8 text-center">🚨 Report Waste Feature - Coming Soon!</div>;
        case 'training':
          return <div className="p-8 text-center">📚 Training Modules - Coming Soon!</div>;
        default:
          return <CitizenDashboard />;
      }
    }

    // Worker App Views
    if (user.role === 'worker') {
      switch (activeView) {
        case 'routes':
          return <div className="p-8 text-center">🗺️ Route Management - Coming Soon!</div>;
        case 'collections':
          return <div className="p-8 text-center">📦 Collection Updates - Coming Soon!</div>;
        case 'profile':
          return <div className="p-8 text-center">👤 Worker Profile - Coming Soon!</div>;
        default:
          return <WorkerDashboard />;
      }
    }

    // Champion App Views
    if (user.role === 'champion') {
      switch (activeView) {
        case 'monitoring':
          return <div className="p-8 text-center">📊 Ward Monitoring - Coming Soon!</div>;
        case 'reports':
          return <div className="p-8 text-center">✅ Verify Reports - Coming Soon!</div>;
        case 'leaderboard':
          return <div className="p-8 text-center">🏆 Community Leaderboard - Coming Soon!</div>;
        default:
          return <ChampionDashboard />;
      }
    }

    // Admin App Views
    if (user.role === 'admin') {
      switch (activeView) {
        case 'analytics':
          return <div className="p-8 text-center">📈 Advanced Analytics - Coming Soon!</div>;
        case 'iot':
          return <div className="p-8 text-center">🔌 IoT Smart Bins - Coming Soon!</div>;
        case 'vehicles':
          return <div className="p-8 text-center">🚛 Vehicle Tracking - Coming Soon!</div>;
        case 'facilities':
          return <div className="p-8 text-center">🏭 Facility Management - Coming Soon!</div>;
        default:
          return <AdminDashboard />;
      }
    }

    return <div className="p-8 text-center">View not found</div>;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      
      <div className="flex-1 ml-64">
        <main className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;