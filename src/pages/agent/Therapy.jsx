import React from 'react';
import { Music, BookOpen, Coffee, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../../components/common/FileUpload';

const Therapy = () => {
    const navigate = useNavigate();

    return (
        <div className="space-y-6">
            <h2 className="text-lg font-bold text-slate-800">Wellbeing Hub</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg shadow-purple-200 cursor-pointer hover:scale-105 transition-transform">
                    <Music className="w-8 h-8 mb-4 opacity-80" />
                    <h3 className="font-bold text-lg mb-1">Calming Playlist</h3>
                    <p className="text-purple-100 text-sm">30 mins of Lo-Fi beats to lower heart rate.</p>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg shadow-blue-200 cursor-pointer hover:scale-105 transition-transform">
                    <BookOpen className="w-8 h-8 mb-4 opacity-80" />
                    <h3 className="font-bold text-lg mb-1">Breathing Exercise</h3>
                    <p className="text-blue-100 text-sm">4-7-8 breathing technique guide.</p>
                </div>

                <div className="bg-gradient-to-br from-white to-white rounded-xl p-6 text-slate-800 shadow-sm border border-slate-200 cursor-pointer hover:shadow-md transition-transform">
                    <Coffee className="w-8 h-8 mb-4 text-orange-500" />
                    <h3 className="font-bold text-lg mb-1">Take a Break</h3>
                    <p className="text-slate-500 text-sm">You've earned a 15 min break — step away and recharge.</p>
                </div>

                <div
                    className="bg-white border border-slate-200 rounded-xl p-6 text-slate-800 shadow-sm cursor-pointer hover:border-brand-300 transition-colors"
                    onClick={() => navigate('/agent/chat')}
                    role="button"
                    tabIndex={0}
                >
                    <MessageSquare className="w-8 h-8 mb-4 text-brand-600" />
                    <h3 className="font-bold text-lg mb-1">Talk to an Agent</h3>
                    <p className="text-slate-500 text-sm">Connect instantly with a live agent for support.</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-3">Add files</h3>
                <p className="text-sm text-slate-500 mb-4">Choose file type and drop files below.</p>
                <FileUpload />
            </div>
        </div>
    );
};

export default Therapy;
