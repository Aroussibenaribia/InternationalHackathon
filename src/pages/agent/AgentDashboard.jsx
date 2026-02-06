import React from 'react';
import { Phone, AlertTriangle, Activity, Calendar } from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import { AGENT_STATS } from '../../data/dummyData';
import { Link } from 'react-router-dom';

const AgentDashboard = () => {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Calls This Week"
                    value={AGENT_STATS.callsToday}
                    icon={Phone}
                    color="blue"
                    trend="up"
                    trendValue="12% from last week"
                />
                <StatCard
                    title="Avg. Toxicity Score"
                    value={`${AGENT_STATS.avgToxicityScore}%`}
                    icon={AlertTriangle}
                    color="green"
                    trend="down"
                    trendValue="5% improvement"
                />
                <StatCard
                    title="Flagged Incidents"
                    value={AGENT_STATS.flaggedIncidents}
                    icon={AlertTriangle}
                    color="orange"
                    trend="neutral"
                    trendValue="Same as yesterday"
                />
                <StatCard
                    title="Wellness Score"
                    value={100 - AGENT_STATS.stressLevel}
                    icon={Activity}
                    color="red"
                    trend="up"
                    trendValue="Keeping steady"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content Area - e.g. Schedule or Recent Flags */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-slate-800">Recent Activity</h2>
                        <Link to="/agent/reports" className="text-sm text-brand-600 hover:text-brand-700 font-medium">View All</Link>
                    </div>

                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center p-4 bg-slate-50 rounded-lg border border-slate-100">
                                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold mr-4">
                                    C
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-slate-800">Call with Customer #{1000 + i}</h4>
                                    <p className="text-sm text-slate-500">Duration: 12:30 • No incidents detected</p>
                                </div>
                                <span className="text-xs text-slate-400">2 hours ago</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Side Panel - Quick Actions/Schedule */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h2 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h2>
                    <div className="space-y-3">
                        <Link to="/agent/chat" className="block w-full py-3 px-4 bg-brand-600 hover:bg-brand-700 text-white text-center rounded-lg font-semibold transition-colors shadow-lg shadow-brand-500/30">
                            Start Live Session
                        </Link>
                        <button className="block w-full py-3 px-4 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-center rounded-lg font-medium transition-colors">
                            Schedule Break
                        </button>
                        <Link to="/agent/therapy" className="block w-full py-3 px-4 bg-purple-50 border border-purple-100 hover:bg-purple-100 text-purple-700 text-center rounded-lg font-medium transition-colors">
                            Wellness Check-in
                        </Link>
                    </div>

                    <div className="mt-8">
                        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Next Shift</h3>
                        <div className="flex items-center space-x-3 text-slate-700">
                            <Calendar className="w-5 h-5 text-slate-400" />
                            <span>Tomorrow, 9:00 AM - 5:00 PM</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AgentDashboard;
