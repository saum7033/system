import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import EntryPage from './pages/EntryPage';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0d2318',
            color: '#d1fae5',
            border: '1px solid #1e3a2a',
            fontFamily: "'DM Mono', monospace",
            fontSize: 12,
          },
          success: { iconTheme: { primary: '#22c55e', secondary: '#0d2318' } },
          error:   { iconTheme: { primary: '#ef4444', secondary: '#0d2318' } },
        }}
      />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"          element={<Navigate to="/entry" replace />} />
          <Route path="/entry"     element={<EntryPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}