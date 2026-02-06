import React from 'react';
import { Link } from 'react-router-dom';
import { MoreHorizontal, ExternalLink, Activity } from 'lucide-react';
import ToxicityBadge from '../../components/common/ToxicityBadge';

const AgentManagement = () => {
    const agents = [
        { id: 1, name: 'John Doe', status: 'Online', calls: 12, avgScore: 15, stress: 35 },
        { id: 2, name: 'Jane Smith', status: 'In Call', calls: 8, avgScore: 12, stress: 42 },
        { id: 3, name: 'Mike Johnson', status: 'Offline', calls: 15, avgScore: 25, stress: 65 },
        { id: 4, name: 'Sarah Connor', status: 'Break', calls: 5, avgScore: 10, stress: 15 },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-800">Team Performance</h2>
                <button className="px-4 py-2 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors shadow-sm">
                    Generate Team Report
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {agents.map((agent) => (
                    <div key={agent.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-lg">
                                    {agent.name.charAt(0)}{agent.name.split(' ')[1].charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-800">{agent.name}</h3>
                                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${agent.status === 'Online' ? 'bg-green-100 text-green-800' :
                                        agent.status === 'In Call' ? 'bg-blue-100 text-blue-800' :
                                            agent.status === 'Offline' ? 'bg-slate-100 text-slate-800' :
                                                'bg-orange-100 text-orange-800'
                                        }`}>
                                        {agent.status}
                                    </span>
                                </div>
                            </div>
                            <button className="text-slate-400 hover:text-slate-600">
                                <MoreHorizontal className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Calls Today</span>
                                <span className="font-medium text-slate-800">{agent.calls}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Avg. Toxicity</span>
                                <span className="font-medium">{agent.avgScore}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Stress Level</span>
                                <div className="flex items-center">
                                    <Activity className={`w-4 h-4 mr-1 ${agent.stress > 50 ? 'text-red-500' : 'text-green-500'}`} />
                                    <span className={`font-medium ${agent.stress > 50 ? 'text-red-600' : 'text-green-600'}`}>
                                        {agent.stress}/100
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                            <span className="text-xs text-slate-400">ID: AG-{1000 + agent.id}</span>
                            <Link to={`/manager/agent/${agent.id}`} className="text-brand-600 hover:text-brand-800 text-sm font-medium flex items-center group-hover:underline">
                                View Details <ExternalLink className="w-3 h-3 ml-1" />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AgentManagement;
