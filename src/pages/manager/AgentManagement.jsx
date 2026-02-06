import React from 'react';
import { Navigate } from 'react-router-dom';

// AgentManagement removed — redirecting to reports
const AgentManagement = () => {
    return <Navigate to="/manager/reports" replace />;
};

export default AgentManagement;
