import React from 'react';
import { Users, Phone, AlertTriangle, TrendingUp, MoreVertical } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import StatCard from '../../components/common/StatCard';
import { MANAGER_STATS, AGENTS } from '../../data/dummyData';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const ManagerDashboard = () => {
    const [selectedAgentId, setSelectedAgentId] = useState(null);

    // Mock Data for Charts
    const callVolumeData = [
        { time: '09:00', calls: 45 },
        { time: '10:00', calls: 82 },
        { time: '11:00', calls: 95 },
        { time: '12:00', calls: 60 },
        { time: '13:00', calls: 75 },
        { time: '14:00', calls: 88 },
        { time: '15:00', calls: 102 },
    ];

    const incidentData = [
        { name: 'Hate Speech', value: 35, color: '#ef4444' }, // Red
        { name: 'Profanity', value: 45, color: '#f97316' },   // Orange
        { name: 'Harassment', value: 20, color: '#eab308' },  // Yellow
    ];

    return (
        <div className="space-y-6">
            {/* Agent Filter + Quick Actions */}
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <label className="text-sm text-slate-600">View overview for</label>
                    <select
                        value={selectedAgentId ?? ''}
                        onChange={(e) => setSelectedAgentId(e.target.value ? Number(e.target.value) : null)}
                        className="p-2 border border-slate-200 rounded"
                    >
                        <option value="">Team</option>
                        {AGENTS.map((a) => (
                            <option key={a.id} value={a.id}>{a.name}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <Link to="/manager/chat" className="px-3 py-2 bg-brand-600 text-white rounded-lg text-sm hover:bg-brand-700">Open Live Chat</Link>
                </div>
            </div>
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {(() => {
                    const selectedAgent = AGENTS.find(a => a.id === selectedAgentId) || null;
                    return (
                        <>
                            <StatCard
                                title={selectedAgent ? 'Agent' : 'Active Agents'}
                                value={selectedAgent ? selectedAgent.name : MANAGER_STATS.activeAgents}
                                icon={Users}
                                color="blue"
                                trend="neutral"
                                trendValue={selectedAgent ? (selectedAgent.status) : 'Full capacity'}
                            />

                            <StatCard
                                title={selectedAgent ? 'Calls Today' : 'Total Calls Today'}
                                value={selectedAgent ? selectedAgent.calls : MANAGER_STATS.totalCallsToday}
                                icon={Phone}
                                color="green"
                                trend="up"
                                trendValue={selectedAgent ? 'Individual' : '15% vs yesterday'}
                            />

                            <StatCard
                                title={selectedAgent ? 'Avg. Toxicity' : 'Flagged Incidents'}
                                value={selectedAgent ? `${selectedAgent.avgScore}%` : MANAGER_STATS.totalFlags}
                                icon={AlertTriangle}
                                color="red"
                                trend="down"
                                trendValue={selectedAgent ? 'Agent average' : '10% decrease'}
                            />

                            <StatCard
                                title={selectedAgent ? 'Stress Level' : 'Avg Team Stress'}
                                value={selectedAgent ? `${selectedAgent.stress}/100` : `${MANAGER_STATS.avgTeamStress}%`}
                                icon={TrendingUp}
                                color="orange"
                                trend="up"
                                trendValue={selectedAgent ? 'Personal' : 'Slight increase'}
                            />
                        </>
                    )
                })()}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Chart - Call Volume */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-slate-800">Call Volume & Stress correlation</h2>
                        <button className="text-slate-400 hover:text-slate-600">
                            <MoreVertical className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={callVolumeData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                                <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" />
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Area type="monotone" dataKey="calls" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorCalls)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Secondary Chart - Incident Types */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h2 className="text-lg font-bold text-slate-800 mb-6">Incident Breakdown</h2>
                    <div className="h-64 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={incidentData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {incidentData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                            <span className="text-2xl font-bold text-slate-800">100</span>
                            <p className="text-xs text-slate-500">Total%</p>
                        </div>
                    </div>
                    <div className="mt-4 space-y-2">
                        {incidentData.map((item) => (
                            <div key={item.name} className="flex items-center justify-between text-sm">
                                <div className="flex items-center">
                                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                                    <span className="text-slate-600">{item.name}</span>
                                </div>
                                <span className="font-semibold text-slate-800">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Live Agent Status Preview (Mini Table) */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-slate-800">Live Agent Status</h2>
                    <button className="text-sm font-medium text-brand-600 hover:text-brand-700">View All Agents</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                <th className="pb-3 pl-2">Agent</th>
                                <th className="pb-3">Status</th>
                                <th className="pb-3">Current Call Duration</th>
                                <th className="pb-3">Toxicity Score</th>
                                <th className="pb-3 text-right pr-2">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {[1, 2, 3, 4].map((i) => (
                                <tr key={i} className="group hover:bg-slate-50 transition-colors">
                                    <td className="py-3 pl-2">
                                        <div className="flex items-center">
                                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 text-xs font-bold mr-3">
                                                AG
                                            </div>
                                            <span className="font-medium text-slate-800">Agent {100 + i}</span>
                                        </div>
                                    </td>
                                    <td className="py-3">
                                        <span className={i === 2 ? "text-yellow-600 font-medium" : "text-green-600 font-medium"}>
                                            {i === 2 ? 'In Call (Flagged)' : 'In Call'}
                                        </span>
                                    </td>
                                    <td className="py-3 text-slate-600">0{i}:15</td>
                                    <td className="py-3">
                                        <div className="flex items-center">
                                            <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden mr-2">
                                                <div
                                                    className={`h-full rounded-full ${i === 2 ? 'bg-red-500' : 'bg-green-500'}`}
                                                    style={{ width: i === 2 ? '85%' : '15%' }}
                                                ></div>
                                            </div>
                                            <span className="text-xs font-medium text-slate-600">{i === 2 ? '85' : '15'}%</span>
                                        </div>
                                    </td>
                                    <td className="py-3 text-right pr-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="text-xs font-medium text-brand-600 hover:text-brand-700 border border-brand-200 px-2 py-1 rounded">Monitor</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ManagerDashboard;
