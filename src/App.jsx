import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Agent Pages
import AgentDashboard from './pages/agent/AgentDashboard';
import LiveChat from './pages/agent/LiveChat';
import AgentReports from './pages/agent/AgentReports';
import Therapy from './pages/agent/Therapy';

// Manager Pages
import ManagerDashboard from './pages/manager/ManagerDashboard';
import ManagerReports from './pages/manager/ManagerReports';
import AgentManagement from './pages/manager/AgentManagement';
import AgentDetail from './pages/manager/AgentDetail';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Default redirect to generic dashboard or login (using agent dashboard for now) */}
        <Route index element={<Navigate to="/agent/dashboard" replace />} />

        {/* Agent Routes */}
        <Route path="agent">
          <Route path="dashboard" element={<AgentDashboard />} />
          <Route path="chat" element={<LiveChat />} />
          <Route path="reports" element={<AgentReports />} />
          <Route path="therapy" element={<Therapy />} />
        </Route>

        {/* Manager Routes */}
        <Route path="manager">
          <Route path="dashboard" element={<ManagerDashboard />} />
          <Route path="reports" element={<ManagerReports />} />
          <Route path="agents" element={<AgentManagement />} />
          <Route path="agent/:id" element={<AgentDetail />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
