/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Hero from './components/sections/Hero';
import Dashboard from './components/sections/Dashboard';
import CardManagement from './components/sections/CardManagement';
import Pricing from './components/sections/Pricing';
import Loans from './components/sections/Loans';
import Resources from './components/sections/Resources';
import Auth from './components/sections/Auth';
import Transfers from './components/sections/Transfers';
import Payments from './components/sections/Payments';
import RiskMonitoring from './components/sections/RiskMonitoring';
import ExpenseManagement from './components/sections/ExpenseManagement';
import Wallet from './components/sections/Wallet';
import Messages from './components/sections/Messages';
import Notifications from './components/sections/Notifications';

export type ViewState = 
  | 'landing' | 'dashboard' | 'cards' | 'loans' | 'pricing' | 'resources' | 'auth'
  | 'transfers' | 'payments' | 'risk' | 'expenses' | 'wallet' | 'messages' | 'notifications';

export default function App() {
  const [activeView, setActiveView] = useState<ViewState>('landing');

  const dashboardViews = ['dashboard', 'transfers', 'payments', 'risk', 'expenses', 'wallet', 'messages', 'notifications'];

  return (
    <div className="relative min-h-screen">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-primary/20 blur-[120px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 blur-[160px] rounded-full" />
      </div>

      <Navbar activeView={activeView} onViewChange={setActiveView} />

      <main className="relative pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {activeView === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Hero onGetStarted={() => setActiveView('dashboard')} />
            </motion.div>
          )}

          {activeView === 'auth' && (
            <motion.div
              key="auth"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
            >
              <Auth 
                onBack={() => setActiveView('landing')} 
                onSuccess={() => setActiveView('dashboard')}
              />
            </motion.div>
          )}

          {dashboardViews.includes(activeView) && (
            <motion.div
              key="dashboard-group"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col lg:flex-row gap-8"
            >
              <Sidebar activeView={activeView} onViewChange={setActiveView} />
              <div className="flex-1 min-w-0">
                <AnimatePresence mode="wait">
                  {activeView === 'dashboard' && <motion.div key="v1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Dashboard /></motion.div>}
                  {activeView === 'transfers' && <motion.div key="v2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Transfers /></motion.div>}
                  {activeView === 'payments' && <motion.div key="v3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Payments /></motion.div>}
                  {activeView === 'risk' && <motion.div key="v4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><RiskMonitoring /></motion.div>}
                  {activeView === 'expenses' && <motion.div key="v5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><ExpenseManagement /></motion.div>}
                  {activeView === 'wallet' && <motion.div key="v6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Wallet /></motion.div>}
                  {activeView === 'messages' && <motion.div key="v7" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Messages /></motion.div>}
                  {activeView === 'notifications' && <motion.div key="v8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><Notifications /></motion.div>}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {activeView === 'cards' && (
             <motion.div
              key="cards"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
             >
               <CardManagement />
             </motion.div>
          )}

          {activeView === 'loans' && (
             <motion.div
              key="loans"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
             >
               <Loans />
             </motion.div>
          )}

          {activeView === 'pricing' && (
             <motion.div
              key="pricing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
             >
               <Pricing />
             </motion.div>
          )}

          {activeView === 'resources' && (
             <motion.div
              key="resources"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
             >
               <Resources />
             </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
