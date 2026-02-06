import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';
import clsx from 'clsx';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color = 'blue' }) => {

    const colorMap = {
        blue: 'text-brand-600 bg-brand-50',
        red: 'text-red-600 bg-red-50',
        green: 'text-green-600 bg-green-50',
        orange: 'text-orange-600 bg-orange-50',
    };

    return (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide">{title}</h3>
                <div className={clsx("p-2 rounded-lg", colorMap[color])}>
                    {Icon && <Icon className="w-5 h-5" />}
                </div>
            </div>

            <div className="flex items-end space-x-2">
                <span className="text-3xl font-bold text-slate-900">{value}</span>
                {trend && (
                    <div className={clsx("flex items-center text-sm font-medium mb-1",
                        trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-slate-500'
                    )}>
                        {trend === 'up' && <ArrowUp className="w-4 h-4 mr-0.5" />}
                        {trend === 'down' && <ArrowDown className="w-4 h-4 mr-0.5" />}
                        {trend === 'neutral' && <Minus className="w-4 h-4 mr-0.5" />}
                        {trendValue}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StatCard;
