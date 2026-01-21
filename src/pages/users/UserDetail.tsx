import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Edit,
    Mail,
    Phone,
    Calendar,
    MapPin,
    CreditCard,
    ShoppingBag,
    DollarSign,
    Gift,
    Clock,
    CheckCircle,
    XCircle,
    Shield,
    Activity,
    BarChart3,
    Download,
    Printer,
    Share2,
    MoreVertical,
    User,
    Home,
    Globe,
    Package,
    Award,
    Star,
} from 'lucide-react';

const UserDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview');

    // Mock user data
    const user = {
        id: id || 'USR001',
        name: 'Nguyễn Văn A',
        email: 'nguyenvana@email.com',
        phone: '0912345678',
        joinDate: '2023-05-15',
        lastActive: '2023-10-15 14:30',
        status: 'active',
        tier: 'gold',
        totalSpent: '₫15,200,000',
        totalOrders: 24,
        totalCashback: '₫1,520,000',
        totalGifts: 5,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nguyen',
        address: '123 Đường ABC, Quận 1, TP.HCM',
        birthday: '1990-05-20',
        gender: 'Nam',
        referralCode: 'REF123456',
        referredUsers: 8,
    };

    const recentOrders = [
        { id: 'ORD001', date: '2023-10-15', amount: '₫2,500,000', status: 'completed' },
        { id: 'ORD002', date: '2023-10-10', amount: '₫1,800,000', status: 'processing' },
        { id: 'ORD003', date: '2023-10-05', amount: '₫3,200,000', status: 'completed' },
    ];

    const cashbackHistory = [
        { id: 'CB001', date: '2023-10-15', amount: '₫150,000', status: 'approved' },
        { id: 'CB002', date: '2023-10-10', amount: '₫85,000', status: 'pending' },
        { id: 'CB003', date: '2023-10-01', amount: '₫200,000', status: 'approved' },
    ];

    const tabs = [
        { id: 'overview', label: 'Tổng quan' },
        { id: 'orders', label: 'Đơn hàng' },
        { id: 'cashback', label: 'Cashback' },
        { id: 'gifts', label: 'Quà tặng' },
        { id: 'activity', label: 'Hoạt động' },
        { id: 'settings', label: 'Cài đặt' },
    ];

    return (
        <div>
            {/* Header */}
            <div className="mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center">
                        <button
                            onClick={() => navigate('/users')}
                            className="mr-4 p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Chi tiết người dùng</h1>
                            <p className="text-gray-600">ID: {user.id}</p>
                        </div>
                    </div>
                    <div className="flex space-x-2 mt-4 sm:mt-0">
                        <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                            <Share2 className="h-4 w-4 mr-2" />
                            Chia sẻ
                        </button>
                        <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                            <Printer className="h-4 w-4 mr-2" />
                            In
                        </button>
                        <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                            <Edit className="h-4 w-4 mr-2" />
                            Chỉnh sửa
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - User Info */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-lg shadow">
                        {/* User Profile Card */}
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex flex-col items-center">
                                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center overflow-hidden mb-4">
                                    {user.avatar ? (
                                        <img
                                            src={user.avatar}
                                            alt={user.name}
                                            className="h-24 w-24 object-cover"
                                        />
                                    ) : (
                                        <User className="h-12 w-12 text-white" />
                                    )}
                                </div>
                                <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                                <div className="flex items-center mt-2">
                                    {user.status === 'active' ? (
                                        <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                                    ) : (
                                        <XCircle className="h-4 w-4 text-red-500 mr-1" />
                                    )}
                                    <span className={`text-sm font-medium ${user.status === 'active' ? 'text-green-600' : 'text-red-600'
                                        }`}>
                                        {user.status === 'active' ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                                <div className="mt-2">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                                        <Award className="h-3 w-3 mr-1" />
                                        {user.tier === 'gold' ? 'Vàng' : 'Hạng người dùng'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* User Details */}
                        <div className="p-6">
                            <h3 className="text-sm font-medium text-gray-900 mb-4">Thông tin cá nhân</h3>
                            <div className="space-y-4">
                                <div className="flex items-center">
                                    <Mail className="h-4 w-4 text-gray-400 mr-3" />
                                    <div>
                                        <p className="text-sm text-gray-600">Email</p>
                                        <p className="text-sm font-medium text-gray-900">{user.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <Phone className="h-4 w-4 text-gray-400 mr-3" />
                                    <div>
                                        <p className="text-sm text-gray-600">Số điện thoại</p>
                                        <p className="text-sm font-medium text-gray-900">{user.phone}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <Calendar className="h-4 w-4 text-gray-400 mr-3" />
                                    <div>
                                        <p className="text-sm text-gray-600">Ngày tham gia</p>
                                        <p className="text-sm font-medium text-gray-900">{user.joinDate}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <Home className="h-4 w-4 text-gray-400 mr-3" />
                                    <div>
                                        <p className="text-sm text-gray-600">Địa chỉ</p>
                                        <p className="text-sm font-medium text-gray-900">{user.address}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <Globe className="h-4 w-4 text-gray-400 mr-3" />
                                    <div>
                                        <p className="text-sm text-gray-600">Mã giới thiệu</p>
                                        <p className="text-sm font-medium text-blue-600">{user.referralCode}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Stats Summary */}
                            <div className="mt-6 pt-6 border-t border-gray-200">
                                <h3 className="text-sm font-medium text-gray-900 mb-4">Tổng quan</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                                        <DollarSign className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                                        <p className="text-xs text-gray-600">Tổng chi</p>
                                        <p className="text-sm font-bold text-gray-900">{user.totalSpent}</p>
                                    </div>
                                    <div className="text-center p-3 bg-green-50 rounded-lg">
                                        <ShoppingBag className="h-5 w-5 text-green-600 mx-auto mb-1" />
                                        <p className="text-xs text-gray-600">Đơn hàng</p>
                                        <p className="text-sm font-bold text-gray-900">{user.totalOrders}</p>
                                    </div>
                                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                                        <Gift className="h-5 w-5 text-purple-600 mx-auto mb-1" />
                                        <p className="text-xs text-gray-600">Quà đổi</p>
                                        <p className="text-sm font-bold text-gray-900">{user.totalGifts}</p>
                                    </div>
                                    <div className="text-center p-3 bg-yellow-50 rounded-lg">
                                        <Star className="h-5 w-5 text-yellow-600 mx-auto mb-1" />
                                        <p className="text-xs text-gray-600">Giới thiệu</p>
                                        <p className="text-sm font-bold text-gray-900">{user.referredUsers}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white rounded-lg shadow mt-6 p-6">
                        <h3 className="text-sm font-medium text-gray-900 mb-4">Hành động nhanh</h3>
                        <div className="space-y-2">
                            <button className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-md">
                                Gửi thông báo
                            </button>
                            <button className="w-full text-left px-3 py-2 text-sm text-green-600 hover:bg-green-50 rounded-md">
                                Cộng điểm thưởng
                            </button>
                            <button className="w-full text-left px-3 py-2 text-sm text-purple-600 hover:bg-purple-50 rounded-md">
                                Đổi hạng thành viên
                            </button>
                            <button className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md">
                                Chặn tài khoản
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Column - Content */}
                <div className="lg:col-span-2">
                    {/* Tabs */}
                    <div className="bg-white rounded-lg shadow mb-6">
                        <div className="border-b border-gray-200">
                            <nav className="flex overflow-x-auto">
                                {tabs.map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`py-3 px-6 text-sm font-medium border-b-2 whitespace-nowrap ${activeTab === tab.id
                                                ? 'border-blue-500 text-blue-600'
                                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </nav>
                        </div>

                        {/* Tab Content */}
                        <div className="p-6">
                            {activeTab === 'overview' && (
                                <div>
                                    <div className="mb-6">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Hoạt động gần đây</h3>
                                        <div className="space-y-4">
                                            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                                                    <ShoppingBag className="h-4 w-4 text-blue-600" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium text-gray-900">Đặt hàng thành công</p>
                                                    <p className="text-xs text-gray-500">ID: ORD001 • ₫2,500,000</p>
                                                </div>
                                                <span className="text-xs text-gray-500">2 giờ trước</span>
                                            </div>
                                            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                                <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center mr-3">
                                                    <DollarSign className="h-4 w-4 text-green-600" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium text-gray-900">Nhận cashback</p>
                                                    <p className="text-xs text-gray-500">₫150,000 • Đã duyệt</p>
                                                </div>
                                                <span className="text-xs text-gray-500">1 ngày trước</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Recent Orders */}
                                        <div>
                                            <div className="flex items-center justify-between mb-4">
                                                <h3 className="text-sm font-medium text-gray-900">Đơn hàng gần đây</h3>
                                                <button className="text-xs text-blue-600 hover:text-blue-800">
                                                    Xem tất cả
                                                </button>
                                            </div>
                                            <div className="space-y-3">
                                                {recentOrders.map(order => (
                                                    <div key={order.id} className="p-3 border border-gray-200 rounded-lg">
                                                        <div className="flex justify-between items-center">
                                                            <div>
                                                                <p className="text-sm font-medium text-gray-900">{order.id}</p>
                                                                <p className="text-xs text-gray-500">{order.date}</p>
                                                            </div>
                                                            <div className="text-right">
                                                                <p className="text-sm font-bold text-gray-900">{order.amount}</p>
                                                                <span className={`text-xs ${order.status === 'completed'
                                                                        ? 'text-green-600'
                                                                        : 'text-yellow-600'
                                                                    }`}>
                                                                    {order.status === 'completed' ? 'Hoàn thành' : 'Đang xử lý'}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Cashback History */}
                                        <div>
                                            <div className="flex items-center justify-between mb-4">
                                                <h3 className="text-sm font-medium text-gray-900">Cashback gần đây</h3>
                                                <button className="text-xs text-blue-600 hover:text-blue-800">
                                                    Xem tất cả
                                                </button>
                                            </div>
                                            <div className="space-y-3">
                                                {cashbackHistory.map(cb => (
                                                    <div key={cb.id} className="p-3 border border-gray-200 rounded-lg">
                                                        <div className="flex justify-between items-center">
                                                            <div>
                                                                <p className="text-sm font-medium text-gray-900">{cb.id}</p>
                                                                <p className="text-xs text-gray-500">{cb.date}</p>
                                                            </div>
                                                            <div className="text-right">
                                                                <p className="text-sm font-bold text-green-600">{cb.amount}</p>
                                                                <span className={`text-xs ${cb.status === 'approved'
                                                                        ? 'text-green-600'
                                                                        : 'text-yellow-600'
                                                                    }`}>
                                                                    {cb.status === 'approved' ? 'Đã duyệt' : 'Chờ xử lý'}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'orders' && (
                                <div>
                                    <p className="text-gray-600">Danh sách đơn hàng của người dùng...</p>
                                </div>
                            )}

                            {activeTab === 'cashback' && (
                                <div>
                                    <p className="text-gray-600">Lịch sử cashback của người dùng...</p>
                                </div>
                            )}

                            {activeTab === 'activity' && (
                                <div>
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-lg font-semibold text-gray-900">Lịch sử hoạt động</h3>
                                        <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                            <Download className="h-4 w-4 mr-2" />
                                            Xuất log
                                        </button>
                                    </div>
                                    <div className="space-y-4">
                                        {[...Array(5)].map((_, i) => (
                                            <div key={i} className="flex items-start border-l-4 border-blue-500 pl-4 py-2">
                                                <div className="h-2 w-2 rounded-full bg-blue-500 mt-2 mr-3"></div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-gray-900">Đăng nhập thành công</p>
                                                    <p className="text-xs text-gray-500">IP: 192.168.1.1 • Device: Chrome on Windows</p>
                                                </div>
                                                <span className="text-xs text-gray-500">2 giờ trước</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* User Notes */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-sm font-medium text-gray-900 mb-4">Ghi chú</h3>
                        <div className="space-y-3">
                            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="text-sm text-gray-900">Khách hàng VIP - Ưu tiên xử lý</p>
                                        <p className="text-xs text-gray-500 mt-1">Nguyễn Văn Admin • 2023-10-10</p>
                                    </div>
                                    <button className="text-gray-400 hover:text-gray-600">
                                        <MoreVertical className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                            <textarea
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                rows={3}
                                placeholder="Thêm ghi chú mới..."
                            />
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">
                                Thêm ghi chú
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDetail;