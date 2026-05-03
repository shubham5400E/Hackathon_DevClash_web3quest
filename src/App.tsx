import React, { useEffect, useState } from 'react';
import {
  WagmiProvider,
  RainbowKitProvider,
  config,
  queryClient,
  lightTheme
} from './services/web3Config';
import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './services/supabase';
import { Toaster } from 'sonner';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Lobby from './pages/Lobby';
import GameSession from './pages/GameSession';
import Learn from './pages/Learn';
import Profile from './pages/Profile';
import Achievements from './pages/Achievements';
import { Layout } from './components/ui/Layout';

export default function App() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
    });

    return () => subscription?.unsubscribe();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-brand-bg"><div className="text-brand-text-muted">Loading...</div></div>;

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider theme={lightTheme({ accentColor: '#6366F1' })}>
          <BrowserRouter>
            <Toaster position="top-center" richColors theme="system" />
            <Routes>
              <Route path="/login" element={!session ? <Login /> : <Navigate to="/" replace />} />
              
              {session ? (
                <Route element={<Layout />}>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/learn" element={<Learn />} />
                  <Route path="/game/lobby" element={<Lobby />} />
                  <Route path="/game/:id" element={<GameSession />} />
                  <Route path="/achievements" element={<Achievements />} />
                  <Route path="/profile" element={<Profile />} />
                </Route>
              ) : (
                <Route path="*" element={<Navigate to="/login" replace />} />
              )}
            </Routes>
          </BrowserRouter>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
