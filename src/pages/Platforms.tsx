import React, { useState } from 'react';
import {
    Search,
    Filter,
    Download,
    Plus,
    Edit,
    Trash2,
    Eye,
    Store,
    Link as LinkIcon,
    DollarSign,
    TrendingUp,
    CheckCircle,
    XCircle,
    RefreshCw,
    ExternalLink,
    Settings,
    Percent,
    Calendar,
    BarChart3,
    Globe,
    Smartphone,
    Laptop,
    CreditCard,
} from 'lucide-react';

interface Platform {
    id: string;
    name: string;
    category: string;
    commission: number;
    status: 'active' | 'inactive' | 'pending';
    totalUsers: number;
    totalCashback: string;
    lastUpdated: string;
    website: string;
    logo: string;
}

interface Shop {
    id: string;
    platformId: string;
    name: string;
    category: string;
    commission: number;
    status: 'active' | 'inactive';
    dealsCount: number;
}

interface Deal {
    id: string;
    platformId: string;
    shopId: string;
    title: string;
    category: string;
    discount: string;
    cashback: string;
    validUntil: string;
    status: 'active' | 'expired';
}

const Platforms: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'platforms' | 'shops' | 'deals'>('platforms');
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedStatus, setSelectedStatus] = useState('all');

    // Mock data
    const platforms: Platform[] = [
        {
            id: 'PLT001',
            name: 'Shopee',
            category: 'E-commerce',
            commission: 5.5,
            status: 'active',
            totalUsers: 8450,
            totalCashback: '₫245,200,000',
            lastUpdated: '2023-10-15',
            website: 'https://shopee.vn',
            logo: 'https://via.placeholder.com/40x40?text=SP',
        },
        {
            id: 'PLT002',
            name: 'Lazada',
            category: 'E-commerce',
            commission: 4.8,
            status: 'active',
            totalUsers: 6230,
            totalCashback: '₫189,500,000',
            lastUpdated: '2023-10-14',
            website: 'https://lazada.vn',
            logo: 'https://via.placeholder.com/40x40?text=LZ',
        },
        {
            id: 'PLT003',
            name: 'Tiki',
            category: 'E-commerce',
            commission: 6.2,
            status: 'inactive',
            totalUsers: 4210,
            totalCashback: '₫156,800,000',
            lastUpdated: '2023-10-10',
            website: 'https://tiki.vn',
            logo: 'https://via.placeholder.com/40x40?text=TK',
        },
        {
            id: 'PLT004',
            name: 'Traveloka',
            category: 'Travel',
            commission: 8.5,
            status: 'active',
            totalUsers: 2890,
            totalCashback: '₫89,300,000',
            lastUpdated: '2023-10-12',
            website: 'https://traveloka.com',
            logo: 'https://via.placeholder.com/40x40?text=TV',
        },
        {
            id: 'PLT005',
            name: 'Agoda',
            category: 'Travel',
            commission: 7.2,
            status: 'pending',
            totalUsers: 1560,
            totalCashback: '₫67,500,000',
            lastUpdated: '2023-10-08',
            website: 'https://agoda.com',
            logo: 'https://via.placeholder.com/40x40?text=AG',
        },
    ];

    const shops: Shop[] = [
        {
            id: 'SHP001',
            platformId: 'PLT001',
            name: 'Shopee Mall - Điện tử',
            category: 'Electronics',
            commission: 6.5,
            status: 'active',
            dealsCount: 24,
        },
        {
            id: 'SHP002',
            platformId: 'PLT001',
            name: 'Shopee Fashion',
            category: 'Fashion',
            commission: 4.5,
            status: 'active',
            dealsCount: 18,
        },
        {
            id: 'SHP003',
            platformId: 'PLT002',
            name: 'LazMall - Chính hãng',
            category: 'Official Store',
            commission: 5.8,
            status: 'active',
            dealsCount: 32,
        },
        {
            id: 'SHP004',
            platformId: 'PLT003',
            name: 'Tiki Trading',
            category: 'Books & Media',
            commission: 7.2,
            status: 'inactive',
            dealsCount: 12,
        },
    ];

    const deals: Deal[] = [
        {
            id: 'DL001',
            platformId: 'PLT001',
            shopId: 'SHP001',
            title: 'Giảm 50% Tai nghe Bluetooth',
            category: 'Electronics',
            discount: '50%',
            cashback: '₫150,000',
            validUntil: '2023-10-31',
            status: 'active',
        },
        {
            id: 'DL002',
            platformId: 'PLT001',
            shopId: 'SHP002',
            title: 'Sale cuối mùa Quần áo',
            category: 'Fashion',
            discount: '30%',
            cashback: '₫85,000',
            validUntil: '2023-10-25',
            status: 'active',
        },
        {
            id: 'DL003',
            platformId: 'PLT002',
            shopId: 'SHP003',
            title: 'Ưu đãi Điện thoại mới',
            category: 'Mobile',
            discount: '15%',
            cashback: '₫200,000',
            validUntil: '2023-10-20',
            status: 'expired',
        },
    ];

    const categories = ['all', 'e-commerce', 'travel', 'food', 'entertainment', 'services'];
    const statusOptions = ['all', 'active', 'inactive', 'pending'];

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'active':
                return <CheckCircle className="h-4 w-4 text-green-500" />;
            case 'inactive':
                return <XCircle className="h-4 w-4 text-red-500" />;
            case 'pending':
                return <RefreshCw className="h-4 w-4 text-yellow-500" />;
            default:
                return null;
        }
    };

    const getCategoryIcon = (category: string) => {
        switch (category.toLowerCase()) {
            case 'e-commerce':
                return <Store className="h-4 w-4 text-blue-500" />;
            case 'travel':
                return <Globe className="h-4 w-4 text-green-500" />;
            case 'electronics':
                return <Smartphone className="h-4 w-4 text-purple-500" />;
            case 'fashion':
                return <CreditCard className="h-4 w-4 text-pink-500" />;
            default:
                return <Store className="h-4 w-4 text-gray-500" />;
        }
    };

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Quản lý Nền tảng</h1>
                        <p className="mt-2 text-gray-600">
                            Quản lý đối tác, cửa hàng và ưu đãi cashback
                        </p>
                    </div>
                    <div className="flex space-x-2 mt-4 sm:mt-0">
                        <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                            <Download className="h-4 w-4 mr-2" />
                            Báo cáo
                        </button>
                        <button className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                            <Plus className="h-4 w-4 mr-2" />
                            Thêm nền tảng
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-blue-100">
                            <Store className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Tổng nền tảng</p>
                            <p className="text-2xl font-semibold text-gray-900">{platforms.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-green-100">
                            <DollarSign className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Hoa hồng TB</p>
                            <p className="text-2xl font-semibold text-gray-900">6.4%</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-purple-100">
                            <BarChart3 className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Tổng cashback</p>
                            <p className="text-2xl font-semibold text-gray-900">₫748.3M</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-orange-100">
                            <TrendingUp className="h-6 w-6 text-orange-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Tăng trưởng</p>
                            <p className="text-2xl font-semibold text-gray-900">+18.5%</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow mb-6">
                <div className="border-b border-gray-200">
                    <nav className="flex -mb-px overflow-x-auto">
                        <button
                            onClick={() => setActiveTab('platforms')}
                            className={`py-4 px-6 text-sm font-medium border-b-2 whitespace-nowrap ${activeTab === 'platforms'
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            <div className="flex items-center">
                                <Globe className="h-4 w-4 mr-2" />
                                Nền tảng ({platforms.length})
                            </div>
                        </button>
                        <button
                            onClick={() => setActiveTab('shops')}
                            className={`py-4 px-6 text-sm font-medium border-b-2 whitespace-nowrap ${activeTab === 'shops'
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            <div className="flex items-center">
                                <Store className="h-4 w-4 mr-2" />
                                Cửa hàng ({shops.length})
                            </div>
                        </button>
                        <button
                            onClick={() => setActiveTab('deals')}
                            className={`py-4 px-6 text-sm font-medium border-b-2 whitespace-nowrap ${activeTab === 'deals'
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            <div className="flex items-center">
                                <DollarSign className="h-4 w-4 mr-2" />
                                Ưu đãi ({deals.length})
                            </div>
                        </button>
                    </nav>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                placeholder={
                                    activeTab === 'platforms' ? 'Tìm kiếm nền tảng...' :
                                        activeTab === 'shops' ? 'Tìm kiếm cửa hàng...' :
                                            'Tìm kiếm ưu đãi...'
                                }
                            />
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex items-center space-x-2">
                            <label className="text-sm text-gray-600 whitespace-nowrap">Danh mục:</label>
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="block w-full sm:w-40 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            >
                                <option value="all">Tất cả</option>
                                {categories.slice(1).map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="flex items-center space-x-2">
                            <label className="text-sm text-gray-600 whitespace-nowrap">Trạng thái:</label>
                            <select
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value)}
                                className="block w-full sm:w-40 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            >
                                <option value="all">Tất cả</option>
                                {statusOptions.slice(1).map((status) => (
                                    <option key={status} value={status}>
                                        {status === 'active' ? 'Hoạt động' :
                                            status === 'inactive' ? 'Ngừng' : 'Chờ duyệt'}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="flex space-x-2">
                            <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                <Filter className="h-4 w-4 mr-2" />
                                Lọc
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Platforms Tab */}
            {activeTab === 'platforms' && (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Nền tảng
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Thông tin
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Hoa hồng
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Người dùng
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Trạng thái
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Thao tác
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {platforms.map((platform) => (
                                    <tr key={platform.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 rounded-md bg-gray-100 flex items-center justify-center">
                                                    {platform.logo ? (
                                                        <img
                                                            src={platform.logo}
                                                            alt={platform.name}
                                                            className="h-8 w-8 rounded"
                                                        />
                                                    ) : (
                                                        <Store className="h-5 w-5 text-gray-400" />
                                                    )}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900">{platform.name}</div>
                                                    <div className="text-sm text-gray-500">ID: {platform.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900">
                                                <div className="flex items-center">
                                                    {getCategoryIcon(platform.category)}
                                                    <span className="ml-2">{platform.category}</span>
                                                </div>
                                                <div className="flex items-center mt-1">
                                                    <LinkIcon className="h-3 w-3 text-gray-400 mr-1" />
                                                    <a
                                                        href={platform.website}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-blue-600 hover:text-blue-800 text-xs truncate max-w-[200px]"
                                                    >
                                                        {platform.website}
                                                    </a>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <Percent className="h-4 w-4 text-green-500 mr-1" />
                                                <span className="text-sm font-medium text-gray-900">{platform.commission}%</span>
                                            </div>
                                            <div className="text-xs text-gray-500 mt-1">Cashback: {platform.totalCashback}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{platform.totalUsers.toLocaleString()}</div>
                                            <div className="text-xs text-gray-500 mt-1">
                                                <Calendar className="h-3 w-3 inline mr-1" />
                                                Cập nhật: {platform.lastUpdated}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                {getStatusIcon(platform.status)}
                                                <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${platform.status === 'active' ? 'bg-green-100 text-green-800' :
                                                        platform.status === 'inactive' ? 'bg-red-100 text-red-800' :
                                                            'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                    {platform.status === 'active' ? 'Hoạt động' :
                                                        platform.status === 'inactive' ? 'Ngừng' : 'Chờ duyệt'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex items-center space-x-2">
                                                <button
                                                    className="text-blue-600 hover:text-blue-900 p-1"
                                                    title="Xem chi tiết"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                <button
                                                    className="text-gray-600 hover:text-gray-900 p-1"
                                                    title="Chỉnh sửa"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </button>
                                                <button
                                                    className="text-gray-600 hover:text-gray-900 p-1"
                                                    title="Cài đặt"
                                                >
                                                    <Settings className="h-4 w-4" />
                                                </button>
                                                <button
                                                    className="text-red-600 hover:text-red-900 p-1"
                                                    title="Xóa"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Shops Tab */}
            {activeTab === 'shops' && (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Cửa hàng
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Nền tảng
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Hoa hồng
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Ưu đãi
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Trạng thái
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Thao tác
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {shops.map((shop) => (
                                    <tr key={shop.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div>
                                                <div className="text-sm font-medium text-gray-900">{shop.name}</div>
                                                <div className="text-sm text-gray-500">ID: {shop.id}</div>
                                                <div className="mt-1">
                                                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                                                        {shop.category}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">
                                                {platforms.find(p => p.id === shop.platformId)?.name || 'N/A'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <Percent className="h-4 w-4 text-green-500 mr-1" />
                                                <span className="text-sm font-medium text-gray-900">{shop.commission}%</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{shop.dealsCount}</div>
                                            <div className="text-xs text-gray-500">ưu đãi đang chạy</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                {shop.status === 'active' ? (
                                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                                ) : (
                                                    <XCircle className="h-4 w-4 text-red-500" />
                                                )}
                                                <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${shop.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                    }`}>
                                                    {shop.status === 'active' ? 'Hoạt động' : 'Ngừng'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex items-center space-x-2">
                                                <button className="text-blue-600 hover:text-blue-900 p-1">
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                <button className="text-gray-600 hover:text-gray-900 p-1">
                                                    <Edit className="h-4 w-4" />
                                                </button>
                                                <button className="text-gray-600 hover:text-gray-900 p-1">
                                                    <Settings className="h-4 w-4" />
                                                </button>
                                                <button className="text-red-600 hover:text-red-900 p-1">
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Deals Tab */}
            {activeTab === 'deals' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {deals.map((deal) => (
                        <div key={deal.id} className="bg-white rounded-lg shadow overflow-hidden">
                            <div className="p-6">
                                {/* Deal Header */}
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900">{deal.title}</h3>
                                        <p className="text-sm text-gray-500 mt-1">ID: {deal.id}</p>
                                    </div>
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${deal.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                        }`}>
                                        {deal.status === 'active' ? 'Đang chạy' : 'Hết hạn'}
                                    </span>
                                </div>

                                {/* Deal Info */}
                                <div className="space-y-3 mb-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">Nền tảng:</span>
                                        <span className="text-sm font-medium text-gray-900">
                                            {platforms.find(p => p.id === deal.platformId)?.name || 'N/A'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">Cửa hàng:</span>
                                        <span className="text-sm font-medium text-gray-900">
                                            {shops.find(s => s.id === deal.shopId)?.name || 'N/A'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">Danh mục:</span>
                                        <span className="text-sm font-medium text-gray-900">{deal.category}</span>
                                    </div>
                                </div>

                                {/* Deal Values */}
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div className="bg-blue-50 rounded-lg p-3">
                                        <p className="text-xs text-blue-600 mb-1">Giảm giá</p>
                                        <p className="text-xl font-bold text-blue-700">{deal.discount}</p>
                                    </div>
                                    <div className="bg-green-50 rounded-lg p-3">
                                        <p className="text-xs text-green-600 mb-1">Cashback</p>
                                        <p className="text-xl font-bold text-green-700">{deal.cashback}</p>
                                    </div>
                                </div>

                                {/* Validity */}
                                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                                            <span className="text-sm text-gray-600">Hết hạn:</span>
                                        </div>
                                        <span className="text-sm font-medium text-gray-900">{deal.validUntil}</span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                    <div className="flex space-x-2">
                                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md">
                                            <Eye className="h-4 w-4" />
                                        </button>
                                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md">
                                            <Edit className="h-4 w-4" />
                                        </button>
                                        <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md">
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                    <button className="inline-flex items-center px-3 py-2 border border-blue-600 text-blue-600 rounded-md text-sm font-medium hover:bg-blue-50">
                                        <ExternalLink className="h-4 w-4 mr-2" />
                                        Xem chi tiết
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Add Platform Button */}
            <div className="mt-6 flex justify-center">
                <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    <Plus className="h-5 w-5 mr-2" />
                    {activeTab === 'platforms' && 'Thêm nền tảng mới'}
                    {activeTab === 'shops' && 'Thêm cửa hàng mới'}
                    {activeTab === 'deals' && 'Thêm ưu đãi mới'}
                </button>
            </div>
        </div>
    );
};

export default Platforms;