import React, { useState } from 'react';
import { Search, Filter, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import ToxicityBadge from '../../components/common/ToxicityBadge';
import { REPORTS_DATA } from '../../data/dummyData';
import Modal from '../../components/common/Modal';

const ManagerReports = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedReport, setSelectedReport] = useState(null);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                <h2 className="font-bold text-slate-800">Incident Reports</h2>
                <div className="flex space-x-3">
                    <div className="relative">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="pl-9 pr-4 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="flex items-center space-x-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors">
                        <Filter className="w-4 h-4" />
                        <span>Filter</span>
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Incident ID</th>
                            <th className="px-6 py-4">Agent</th>
                            <th className="px-6 py-4">Customer</th>
                            <th className="px-6 py-4">Severity</th>
                            <th className="px-6 py-4">Time</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {REPORTS_DATA.map((report) => (
                            <tr key={report.id} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setSelectedReport(report)}>
                                <td className="px-6 py-4">
                                    {report.status === 'Resolved' && <CheckCircle className="w-5 h-5 text-green-500" />}
                                    {report.status === 'Pending' && <Clock className="w-5 h-5 text-orange-500" />}
                                    {report.status === 'Reviewed' && <CheckCircle className="w-5 h-5 text-blue-500" />}
                                </td>
                                <td className="px-6 py-4 font-mono text-sm text-slate-600">{report.id}</td>
                                <td className="px-6 py-4 font-medium text-slate-800">{report.agentName}</td>
                                <td className="px-6 py-4 text-slate-600">{report.customerName}</td>
                                <td className="px-6 py-4">
                                    <ToxicityBadge level={report.severity} score={report.maxToxicity} size="sm" />
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500">{new Date(report.date).toLocaleTimeString()}</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-brand-600 hover:text-brand-700 font-medium text-sm">Review</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal
                isOpen={!!selectedReport}
                onClose={() => setSelectedReport(null)}
                title="Manager Review - Incident Details"
            >
                {selectedReport && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between p-4 bg-red-50 border border-red-100 rounded-lg">
                            <div className="flex items-center space-x-3">
                                <AlertTriangle className="w-6 h-6 text-red-600" />
                                <div>
                                    <h4 className="font-bold text-red-900">Severity: {selectedReport.severity}</h4>
                                    <p className="text-red-700 text-sm">Detected toxicity score of {selectedReport.maxToxicity}%</p>
                                </div>
                            </div>
                            <button className="px-4 py-2 bg-white text-red-600 border border-red-200 rounded-lg text-sm font-medium hover:bg-red-50">
                                Escalate
                            </button>
                        </div>

                        <div>
                            <h4 className="font-bold text-slate-800 mb-2">Transcript Analysis</h4>
                            <div className="bg-slate-900 rounded-lg p-4 text-slate-300 font-mono text-sm">
                                <p>[00:04] <span className="text-blue-400">Agent:</span> Hello, this is {selectedReport.agentName}.</p>
                                <p>[00:15] <span className="text-red-400">Customer:</span> [Flagged] You people are incompetent!</p>
                                <p className="text-slate-500 italic mt-2">// AI Note: Aggression detected at 00:15</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Agent Performance</h5>
                                <p className="text-sm text-slate-700">Agent remained calm. Adhered to de-escalation protocol.</p>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                                <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Recommendation</h5>
                                <p className="text-sm text-slate-700">Flag customer account for abusive behavior.</p>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default ManagerReports;
