import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Legend } from 'recharts';
import { Heart, Music, Coffee, BookOpen } from 'lucide-react';
import { WELLNESS_DATA } from '../../data/dummyData';

const Therapy = () => {
    // Data for Stress Meter (Radial Bar)
    const stressData = [
        { name: 'Relaxed', value: 100, fill: '#f1f5f9' },
        { name: 'Stress Level', value: 35, fill: '#f43f5e' }
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Weekly Exposure Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h2 className="text-lg font-bold text-slate-800 mb-6">Weekly Exposure to Toxicity</h2>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={WELLNESS_DATA} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                                <Tooltip
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="exposure" name="High Toxicity Minutes" fill="#f97316" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Current Status / Stress Meter */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center justify-center">
                    <h2 className="text-lg font-bold text-slate-800 mb-4">Current Stress Level</h2>
                    <div className="h-64 w-full relative flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadialBarChart innerRadius="70%" outerRadius="100%" barSize={20} data={stressData} startAngle={180} endAngle={0} cx="50%" cy="70%">
                                <RadialBar background dataKey="value" cornerRadius={10} />
                            </RadialBarChart>
                        </ResponsiveContainer>
                        <div className="absolute top-[60%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                            <span className="text-4xl font-bold text-slate-800">35<span className="text-lg text-slate-400">/100</span></span>
                            <p className="text-sm text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full mt-2">Healthy Range</p>
                        </div>
                    </div>
                    <p className="text-center text-slate-500 text-sm mt-0 px-4">
                        Your biometrics suggest a calm state. Keep up the good work!
                    </p>
                </div>
            </div>

            {/* AI Recommendations */}
            <div>
                <h2 className="text-lg font-bold text-slate-800 mb-4">Recommended Decompression Activities</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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

                    <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-xl p-6 text-white shadow-lg shadow-orange-200 cursor-pointer hover:scale-105 transition-transform">
                        <Coffee className="w-8 h-8 mb-4 opacity-80" />
                        <h3 className="font-bold text-lg mb-1">Take a Break</h3>
                        <p className="text-orange-100 text-sm">You've earned a 15 min coffee break.</p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-6 text-slate-800 shadow-sm cursor-pointer hover:border-brand-300 transition-colors group">
                        <Heart className="w-8 h-8 mb-4 text-pink-500 group-hover:scale-110 transition-transform" />
                        <h3 className="font-bold text-lg mb-1">Talk to a Peer</h3>
                        <p className="text-slate-500 text-sm">Connect with a wellness buddy.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Therapy;
