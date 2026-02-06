import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Agent Pages
import LiveChat from './pages/agent/LiveChat';
import Therapy from './pages/agent/Therapy';

// Manager Pages
import ManagerDashboard from './pages/manager/ManagerDashboard';
import ManagerReports from './pages/manager/ManagerReports';
import AgentDetail from './pages/manager/AgentDetail';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Default redirect for root -> agent therapy */}
        <Route index element={<Navigate to="/agent/therapy" replace />} />

        {/* Agent Routes */}
        <Route path="agent">
          <Route index element={<Navigate to="therapy" replace />} />
          <Route path="chat" element={<LiveChat />} />
          <Route path="therapy" element={<Therapy />} />
        </Route>

        {/* Manager Routes */}
        <Route path="manager">
          <Route index element={<Navigate to="reports" replace />} />
          <Route path="dashboard" element={<ManagerDashboard />} />
          <Route path="reports" element={<ManagerReports />} />
          <Route path="chat" element={<LiveChat />} />
          <Route path="agent/:id" element={<AgentDetail />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
