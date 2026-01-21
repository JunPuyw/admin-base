import React from 'react';
import { LucideAArrowDown } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: string;
    change: string;
    // icon: LucideAArrowDown;
    color: string;
    trend?: 'up' | 'down';
}

const StatsCard: React.FC<StatsCardProps> = ({
    title,
    value,
    change,
    icon: Icon,
    color,
    trend = 'up',
}) => {
    return (
        <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
                <div className={`p-3 rounded-lg ${color}`}>
                    <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">{title}</p>
                    <div className="flex items-baseline">
                        <p className="text-2xl font-semibold text-gray-900">{value}</p>
                        <span className={`ml-2 text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'
                            }`}>
                            {change}
                        </span>
                    </div>
                </div>
            </div>
            <div className="mt-4">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                        className={`h-full ${trend === 'up' ? 'bg-green-500' : 'bg-red-500'}`}
                        style={{ width: trend === 'up' ? '75%' : '25%' }}
                    />
                </div>
            </div>
        </div>
    );
};

export default StatsCard;