import React from 'react';
import { Bell, Search, Settings } from 'lucide-react';

const Header = ({ title }) => {
    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 w-full">
            <h1 className="text-2xl font-bold text-slate-800">{title}</h1>

            <div className="flex items-center space-x-6">
                <div className="relative">
                    <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="pl-10 pr-4 py-2 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent w-64 text-sm"
                    />
                </div>

                <button className="relative p-2 text-slate-400 hover:text-brand-600 transition-colors">
                    <Bell className="w-6 h-6" />
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <button className="p-2 text-slate-400 hover:text-brand-600 transition-colors">
                    <Settings className="w-6 h-6" />
                </button>
            </div>
        </header>
    );
};

export default Header;
