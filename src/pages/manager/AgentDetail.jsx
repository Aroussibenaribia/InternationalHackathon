import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Phone, AlertTriangle, Activity, Calendar } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import StatCard from '../../components/common/StatCard';

const AgentDetail = () => {
    const { id } = useParams();

    // Mock Data specific to agent
    const performanceData = [
        { day: 'Mon', score: 12 },
        { day: 'Tue', score: 18 },
        { day: 'Wed', score: 15 },
        { day: 'Thu', score: 25 },
        { day: 'Fri', score: 20 },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center space-x-4 mb-2">
                <Link to="/manager/reports" className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                    <ArrowLeft className="w-5 h-5 text-slate-500" />
                </Link>
                <h2 className="text-xl font-bold text-slate-800">Agent {id || 'Detail'}</h2>
            </div>

            {/* Agent Profile & Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 md:col-span-1">
                    <div className="flex flex-col items-center">
                        <div className="w-24 h-24 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-3xl mb-4">
                            JD
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">John Doe</h3>
                        <p className="text-slate-500">Customer Support Specialist</p>
                        <div className="mt-4 flex space-x-2">
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Online</span>
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">Level 2</span>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <StatCard title="Performance Score" value="92%" icon={Activity} color="green" trend="up" trendValue="Top 10%" />
                    <StatCard title="Avg Handling Time" value="4m 32s" icon={Clock} color="blue" trend="down" trendValue="Improved" />
                    <StatCard title="Flagged Calls" value="3" icon={AlertTriangle} color="orange" />
                    <StatCard title="Wellness Check" value="Stable" icon={Heart} color="purple" />
                </div>
            </div>

            {/* Performance Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-4">Toxicity Exposure Trend</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={performanceData}>
                                <defs>
                                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip />
                                <Area type="monotone" dataKey="score" stroke="#f97316" fillOpacity={1} fill="url(#colorScore)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-4">Call Sentiment Analysis</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={performanceData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip />
                                <Bar dataKey="score" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Simple icon components for internal use if not imported
const Clock = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
);
const Heart = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
);

export default AgentDetail;
