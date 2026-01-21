import React from 'react';
import {
    Users,
    DollarSign,
    Gift,
    ShoppingBag,
    TrendingUp,
    TrendingDown,
    BarChart3,
    Calendar,
    ArrowUpRight,
    ArrowDownRight,
} from 'lucide-react';
import StatsCard from '../components/StatsCard';

const Dashboard: React.FC = () => {
    const stats = [
        {
            title: 'Tổng người dùng',
            value: '12,345',
            change: '+12.5%',
            icon: Users,
            color: 'bg-blue-500',
            trend: 'up' as const,
        },
        {
            title: 'Doanh thu',
            value: '₫45.2M',
            change: '+8.2%',
            icon: DollarSign,
            color: 'bg-green-500',
            trend: 'up' as const,
        },
        {
            title: 'Quà tặng',
            value: '1,234',
            change: '-3.2%',
            icon: Gift,
            color: 'bg-purple-500',
            trend: 'down' as const,
        },
        {
            title: 'Nền tảng',
            value: '24',
            change: '+2',
            icon: ShoppingBag,
            color: 'bg-orange-500',
            trend: 'up' as const,
        },
    ];

    const recentActivities = [
        { user: 'Nguyễn Văn A', action: 'Đăng ký mới', time: '2 phút trước', status: 'success' },
        { user: 'Trần Thị B', action: 'Yêu cầu cashback', time: '10 phút trước', status: 'pending' },
        { user: 'Lê Văn C', action: 'Đổi quà tặng', time: '1 giờ trước', status: 'success' },
        { user: 'Phạm Thị D', action: 'Hủy đơn hàng', time: '2 giờ trước', status: 'error' },
        { user: 'Hoàng Văn E', action: 'Nạp tiền', time: '3 giờ trước', status: 'success' },
    ];

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="mt-2 text-gray-600">
                    Tổng quan hoạt động hệ thống
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                {stats.map((stat, index) => (
                    <StatsCard key={index} {...stat} />
                ))}
            </div>

            {/* Charts & Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-semibold text-gray-900">Doanh thu</h3>
                            <div className="flex items-center space-x-2">
                                <Calendar className="h-4 w-4 text-gray-400" />
                                <span className="text-sm text-gray-600">Tháng này</span>
                            </div>
                        </div>
                        <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg">
                            <div className="text-center">
                                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                                <p className="text-gray-500">Biểu đồ doanh thu sẽ hiển thị ở đây</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activities */}
                <div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-6">Hoạt động gần đây</h3>
                        <div className="space-y-4">
                            {recentActivities.map((activity, index) => (
                                <div key={index} className="flex items-start">
                                    <div className={`h-2 w-2 rounded-full mt-2 ${activity.status === 'success' ? 'bg-green-500' :
                                            activity.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                                        }`} />
                                    <div className="ml-3 flex-1">
                                        <div className="flex justify-between">
                                            <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                                            <span className="text-xs text-gray-500">{activity.time}</span>
                                        </div>
                                        <p className="text-sm text-gray-600">{activity.action}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-6 py-2 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                            Xem tất cả
                        </button>
                    </div>
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="mt-6">
                <div className="bg-white rounded-lg shadow">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900">Giao dịch gần đây</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Người dùng
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Loại
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Số tiền
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Trạng thái
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Thời gian
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                                                <span className="text-sm font-medium text-blue-600">N</span>
                                            </div>
                                            <div className="ml-3">
                                                <p className="text-sm font-medium text-gray-900">Nguyễn Văn A</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        Cashback
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center text-green-600">
                                            <ArrowUpRight className="h-4 w-4 mr-1" />
                                            <span className="text-sm font-medium">₫150,000</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                                            Thành công
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        10:25 AM
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center">
                                                <span className="text-sm font-medium text-purple-600">T</span>
                                            </div>
                                            <div className="ml-3">
                                                <p className="text-sm font-medium text-gray-900">Trần Thị B</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        Mua quà
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center text-red-600">
                                            <ArrowDownRight className="h-4 w-4 mr-1" />
                                            <span className="text-sm font-medium">₫500,000</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                                            Đang xử lý
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        09:15 AM
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;