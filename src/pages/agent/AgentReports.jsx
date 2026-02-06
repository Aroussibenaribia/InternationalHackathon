import React, { useState } from 'react';
import { Search, Filter, Eye } from 'lucide-react';
import ToxicityBadge from '../../components/common/ToxicityBadge';
import Modal from '../../components/common/Modal';
import { REPORTS_DATA } from '../../data/dummyData';

const AgentReports = () => {
    const [selectedReport, setSelectedReport] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredReports = REPORTS_DATA.filter(report =>
        report.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.summary.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                <div className="relative w-full sm:w-96">
                    <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder="Search reports..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 w-full rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                </div>
                <button className="flex items-center space-x-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors">
                    <Filter className="w-4 h-4" />
                    <span>Filter</span>
                </button>
            </div>

            {/* Reports Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">ID</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date & Time</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Severity</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filteredReports.map((report) => (
                            <tr key={report.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 text-sm font-medium text-slate-900">{report.id}</td>
                                <td className="px-6 py-4 text-sm text-slate-500">
                                    {new Date(report.date).toLocaleDateString()} <br />
                                    <span className="text-xs">{new Date(report.date).toLocaleTimeString()}</span>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-700">{report.customerName}</td>
                                <td className="px-6 py-4">
                                    <ToxicityBadge level={report.severity} score={report.maxToxicity} size="sm" />
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 text-xs font-medium bg-slate-100 text-slate-600 rounded-full">
                                        {report.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => setSelectedReport(report)}
                                        className="text-brand-600 hover:text-brand-800 p-2 hover:bg-brand-50 rounded-lg transition-colors"
                                    >
                                        <Eye className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Detail Modal */}
            <Modal
                isOpen={!!selectedReport}
                onClose={() => setSelectedReport(null)}
                title={`Incident Details - ${selectedReport?.id}`}
            >
                {selectedReport && (
                    <div className="space-y-6">
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <span className="text-slate-500 block mb-1">Customer</span>
                                    <span className="font-semibold text-slate-800">{selectedReport.customerName}</span>
                                </div>
                                <div>
                                    <span className="text-slate-500 block mb-1">Timestamp</span>
                                    <span className="font-semibold text-slate-800">{new Date(selectedReport.date).toLocaleString()}</span>
                                </div>
                                <div>
                                    <span className="text-slate-500 block mb-1">Max Toxicity</span>
                                    <ToxicityBadge score={selectedReport.maxToxicity} size="sm" />
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold text-slate-800 mb-2">Summary</h4>
                            <p className="text-slate-600 text-sm leading-relaxed bg-white border border-slate-200 p-3 rounded-lg">
                                {selectedReport.summary}
                            </p>
                        </div>

                        <div>
                            <h4 className="font-semibold text-slate-800 mb-2">Transcript Snippet</h4>
                            <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm text-slate-300">
                                <p><span className="text-blue-400">Agent:</span> How can I help you today?</p>
                                <p className="mt-2"><span className="text-red-400">Customer:</span> [Flagged Content] This service is terrible...</p>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default AgentReports;
