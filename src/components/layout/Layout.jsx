import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = () => {
    const location = useLocation();
    const isManager = location.pathname.startsWith('/manager');

    // Determine title based on path
    const getTitle = () => {
        const path = location.pathname;
        if (path.includes('dashboard')) return 'Dashboard';
        if (path.includes('chat')) return 'Live Session';
        if (path.includes('reports')) return 'Reports & Analytics';
        if (path.includes('therapy')) return 'Therapy & Wellbeing';
        if (path.includes('agents')) return 'Agent Management';
        return 'SafeWork AI';
    };

    return (
        <div className="flex min-h-screen bg-slate-50">
            <Sidebar role={isManager ? 'manager' : 'agent'} />
            <div className="flex-1 ml-64 flex flex-col">
                <Header title={getTitle()} />
                <main className="flex-1 p-8 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
