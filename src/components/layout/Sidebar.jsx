import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, FileText, Heart, Users, Activity, ShieldAlert } from 'lucide-react';
import clsx from 'clsx';

const Sidebar = ({ role = 'agent' }) => {
    const agentLinks = [
        { to: '/agent/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/agent/chat', icon: MessageSquare, label: 'Live Chat' },
        { to: '/agent/reports', icon: FileText, label: 'Reports' },
        { to: '/agent/therapy', icon: Heart, label: 'Therapy & Wellbeing' },
    ];

    const managerLinks = [
        { to: '/manager/dashboard', icon: LayoutDashboard, label: 'Overview' },
        { to: '/manager/reports', icon: ShieldAlert, label: 'Reports & Flags' },
        { to: '/manager/agents', icon: Users, label: 'Agent Management' },
    ];

    const links = role === 'manager' ? managerLinks : agentLinks;

    return (
        <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col h-screen fixed left-0 top-0 border-r border-slate-800">
            <div className="p-6 flex items-center space-x-3 border-b border-slate-800">
                <Activity className="w-8 h-8 text-brand-500" />
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-brand-100">
                    SafeWork AI
                </span>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-2">
                <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
                    {role === 'manager' ? 'Manager Workspace' : 'Agent Workspace'}
                </p>

                {links.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) =>
                            clsx(
                                "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group",
                                isActive
                                    ? "bg-brand-600 text-white shadow-lg shadow-brand-900/50"
                                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                            )
                        }
                    >
                        <link.icon className="w-5 h-5" />
                        <span className="font-medium">{link.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-slate-800/50">
                    <div className="w-10 h-10 rounded-full bg-brand-500 flex items-center justify-center text-white font-bold">
                        {role === 'manager' ? 'M' : 'A'}
                    </div>
                    <div className="overflow-hidden">
                        <h4 className="text-sm font-semibold text-white truncate">
                            {role === 'manager' ? 'Sarah Connor' : 'John Doe'}
                        </h4>
                        <p className="text-xs text-slate-400 truncate">
                            {role === 'manager' ? 'Manager' : 'Support Agent'}
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
