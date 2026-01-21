import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search,
    Filter,
    Download,
    CheckCircle,
    XCircle,
    Clock,
    RefreshCw,
    DollarSign,
    User,
    Calendar,
    ExternalLink,
    ChevronDown,
    Plus,
    Upload,
    Settings,
    BarChart3,
    FileText,
    Eye,
    Edit,
    Trash2,
    MoreVertical,
    Check,
    X,
    ArrowUpDown,
    Zap,
    History,
    Percent,
    Clock4,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';

interface CashbackRequest {
    id: string;
    user: string;
    userId: string;
    amount: string;
    platform: string;
    platformId: string;
    orderId: string;
    orderAmount: string;
    date: string;
    status: 'pending' | 'approved' | 'rejected' | 'processing';
    proof: string;
    cashbackRate: number;
    estimatedTime: string;
    notes?: string;
    attachments: string[];
}

const Cashback: React.FC = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('all');
    const [search, setSearch] = useState('');
    const [selectedPlatform, setSelectedPlatform] = useState('all');
    const [selectedDateRange, setSelectedDateRange] = useState('all');
    const [selectedRequests, setSelectedRequests] = useState<string[]>([]);
    const [showBulkActions, setShowBulkActions] = useState(false);
    const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
    const [sortBy, setSortBy] = useState<'date' | 'amount' | 'user'>('date');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

    const tabs = [
        { id: 'all', label: 'Tất cả', count: 125, icon: FileText },
        { id: 'pending', label: 'Chờ xử lý', count: 24, icon: Clock },
        { id: 'processing', label: 'Đang xử lý', count: 15, icon: RefreshCw },
        { id: 'approved', label: 'Đã duyệt', count: 89, icon: CheckCircle },
        { id: 'rejected', label: 'Từ chối', count: 12, icon: XCircle },
    ];

    const platforms = [
        { id: 'all', name: 'Tất cả nền tảng' },
        { id: 'shopee', name: 'Shopee', color: 'orange' },
        { id: 'lazada', name: 'Lazada', color: 'blue' },
        { id: 'tiki', name: 'Tiki', color: 'red' },
        { id: 'traveloka', name: 'Traveloka', color: 'green' },
        { id: 'agoda', name: 'Agoda', color: 'purple' },
    ];

    const dateRanges = [
        { id: 'all', label: 'Tất cả thời gian' },
        { id: 'today', label: 'Hôm nay' },
        { id: 'week', label: 'Tuần này' },
        { id: 'month', label: 'Tháng này' },
        { id: 'custom', label: 'Tùy chọn' },
    ];

    const bulkActions = [
        { id: 'approve', label: 'Duyệt chọn', icon: CheckCircle, color: 'green' },
        { id: 'reject', label: 'Từ chối chọn', icon: XCircle, color: 'red' },
        { id: 'process', label: 'Xử lý chọn', icon: RefreshCw, color: 'blue' },
        { id: 'export', label: 'Xuất chọn', icon: Download, color: 'gray' },
        { id: 'delete', label: 'Xóa chọn', icon: Trash2, color: 'red' },
    ];

    const cashbackRequests: CashbackRequest[] = [
        {
            id: 'CB001',
            user: 'Nguyễn Văn A',
            userId: 'USR001',
            amount: '₫150,000',
            platform: 'Shopee',
            platformId: 'shopee',
            orderId: 'ORD123456',
            orderAmount: '₫3,000,000',
            date: '2023-10-15',
            status: 'approved',
            proof: 'uploaded',
            cashbackRate: 5,
            estimatedTime: '2 giờ',
            attachments: ['receipt.jpg', 'invoice.pdf'],
            notes: 'Khách hàng VIP',
        },
        {
            id: 'CB002',
            user: 'Trần Thị B',
            userId: 'USR002',
            amount: '₫85,000',
            platform: 'Tiki',
            platformId: 'tiki',
            orderId: 'ORD789012',
            orderAmount: '₫1,700,000',
            date: '2023-10-14',
            status: 'pending',
            proof: 'uploaded',
            cashbackRate: 5,
            estimatedTime: '24 giờ',
            attachments: ['screenshot.png'],
        },
        {
            id: 'CB003',
            user: 'Lê Văn C',
            userId: 'USR003',
            amount: '₫200,000',
            platform: 'Lazada',
            platformId: 'lazada',
            orderId: 'ORD345678',
            orderAmount: '₫4,000,000',
            date: '2023-10-13',
            status: 'rejected',
            proof: 'missing',
            cashbackRate: 5,
            estimatedTime: 'Đã từ chối',
            attachments: [],
            notes: 'Không có hóa đơn',
        },
        {
            id: 'CB004',
            user: 'Phạm Thị D',
            userId: 'USR004',
            amount: '₫75,000',
            platform: 'Shopee',
            platformId: 'shopee',
            orderId: 'ORD901234',
            orderAmount: '₫1,500,000',
            date: '2023-10-12',
            status: 'processing',
            proof: 'verified',
            cashbackRate: 5,
            estimatedTime: '12 giờ',
            attachments: ['receipt.jpg', 'payment_confirmation.pdf'],
        },
        {
            id: 'CB005',
            user: 'Hoàng Văn E',
            userId: 'USR005',
            amount: '₫300,000',
            platform: 'Traveloka',
            platformId: 'traveloka',
            orderId: 'ORD567890',
            orderAmount: '₫3,000,000',
            date: '2023-10-11',
            status: 'approved',
            proof: 'uploaded',
            cashbackRate: 10,
            estimatedTime: '4 giờ',
            attachments: ['booking_confirmation.pdf'],
        },
    ];

    const stats = [
        {
            title: 'Tổng cashback',
            value: '₫45.2M',
            change: '+12.5%',
            trend: 'up',
            icon: DollarSign,
            color: 'bg-blue-500',
        },
        {
            title: 'Đã duyệt',
            value: '89',
            change: '+8.2%',
            trend: 'up',
            icon: CheckCircle,
            color: 'bg-green-500',
        },
        {
            title: 'Đang chờ',
            value: '24',
            change: '-3.2%',
            trend: 'down',
            icon: Clock,
            color: 'bg-yellow-500',
        },
        {
            title: 'Tỷ lệ duyệt',
            value: '89.2%',
            change: '+1.5%',
            trend: 'up',
            icon: Percent,
            color: 'bg-purple-500',
        },
    ];

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'approved':
                return <CheckCircle className="h-4 w-4 text-green-500" />;
            case 'rejected':
                return <XCircle className="h-4 w-4 text-red-500" />;
            case 'pending':
                return <Clock className="h-4 w-4 text-yellow-500" />;
            case 'processing':
                return <RefreshCw className="h-4 w-4 text-blue-500" />;
            default:
                return null;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved':
                return 'bg-green-100 text-green-800';
            case 'rejected':
                return 'bg-red-100 text-red-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'processing':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'approved':
                return 'Đã duyệt';
            case 'rejected':
                return 'Từ chối';
            case 'pending':
                return 'Chờ xử lý';
            case 'processing':
                return 'Đang xử lý';
            default:
                return status;
        }
    };

    const handleSort = (column: 'date' | 'amount' | 'user') => {
        if (sortBy === column) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(column);
            setSortOrder('desc');
        }
    };

    const handleSelectRequest = (requestId: string) => {
        setSelectedRequests(prev =>
            prev.includes(requestId)
                ? prev.filter(id => id !== requestId)
                : [...prev, requestId]
        );
    };

    const handleSelectAll = () => {
        if (selectedRequests.length === filteredRequests.length) {
            setSelectedRequests([]);
        } else {
            setSelectedRequests(filteredRequests.map(req => req.id));
        }
    };

    const handleBulkAction = (action: string) => {
        if (selectedRequests.length === 0) {
            alert('Vui lòng chọn ít nhất một yêu cầu cashback');
            return;
        }

        const actionMessages = {
            approve: `Duyệt ${selectedRequests.length} yêu cầu cashback?`,
            reject: `Từ chối ${selectedRequests.length} yêu cầu cashback?`,
            delete: `Xóa ${selectedRequests.length} yêu cầu cashback? Hành động này không thể hoàn tác.`,
            export: `Xuất ${selectedRequests.length} yêu cầu cashback?`,
            process: `Bắt đầu xử lý ${selectedRequests.length} yêu cầu cashback?`,
        };

        if (window.confirm(actionMessages[action as keyof typeof actionMessages])) {
            console.log(`Bulk ${action}:`, selectedRequests);
            setSelectedRequests([]);
            setShowBulkActions(false);
        }
    };

    const handleViewDetail = (requestId: string) => {
        navigate(`/cashback/${requestId}`);
    };

    const handleEditRequest = (requestId: string) => {
        navigate(`/cashback/${requestId}/edit`);
    };

    const handleApprove = (requestId: string) => {
        if (window.confirm('Duyệt yêu cầu cashback này?')) {
            console.log('Approve:', requestId);
        }
    };

    const handleReject = (requestId: string) => {
        if (window.confirm('Từ chối yêu cầu cashback này?')) {
            console.log('Reject:', requestId);
        }
    };

    const handleExport = () => {
        console.log('Exporting cashback data...');
        alert('Đang xuất dữ liệu cashback...');
    };

    const filteredRequests = cashbackRequests
        .filter(request => {
            if (activeTab !== 'all' && request.status !== activeTab) {
                return false;
            }
            if (selectedPlatform !== 'all' && request.platformId !== selectedPlatform) {
                return false;
            }
            if (search) {
                const searchLower = search.toLowerCase();
                return (
                    request.id.toLowerCase().includes(searchLower) ||
                    request.user.toLowerCase().includes(searchLower) ||
                    request.orderId.toLowerCase().includes(searchLower) ||
                    request.platform.toLowerCase().includes(searchLower)
                );
            }
            return true;
        })
        .sort((a, b) => {
            if (sortBy === 'date') {
                return sortOrder === 'asc'
                    ? new Date(a.date).getTime() - new Date(b.date).getTime()
                    : new Date(b.date).getTime() - new Date(a.date).getTime();
            }
            if (sortBy === 'amount') {
                const aValue = parseInt(a.amount.replace(/[^0-9]/g, ''));
                const bValue = parseInt(b.amount.replace(/[^0-9]/g, ''));
                return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
            }
            if (sortBy === 'user') {
                return sortOrder === 'asc'
                    ? a.user.localeCompare(b.user)
                    : b.user.localeCompare(a.user);
            }
            return 0;
        });

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Quản lý Cashback</h1>
                        <p className="mt-2 text-gray-600">
                            Theo dõi và xử lý các yêu cầu cashback
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4 sm:mt-0">
                        <button
                            onClick={() => navigate('/cashback/create')}
                            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            <Plus className="h-4 w-4 mr-2" />
                            Thêm thủ công
                        </button>
                        <button
                            onClick={() => navigate('/cashback/batch')}
                            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            <Upload className="h-4 w-4 mr-2" />
                            Xử lý hàng loạt
                        </button>
                        <button
                            onClick={() => navigate('/cashback/settings')}
                            className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                        >
                            <Settings className="h-4 w-4 mr-2" />
                            Cài đặt
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className={`p-3 rounded-lg ${stat.color}`}>
                                <stat.icon className="h-6 w-6 text-white" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                                <div className="flex items-baseline">
                                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                                    <span className={`ml-2 text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                                        }`}>
                                        {stat.change}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Bulk Actions Bar */}
            {selectedRequests.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center mb-2 sm:mb-0">
                            <CheckCircle className="h-5 w-5 text-blue-500 mr-2" />
                            <span className="text-sm font-medium text-blue-800">
                                Đã chọn {selectedRequests.length} yêu cầu cashback
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {bulkActions.map(action => (
                                <button
                                    key={action.id}
                                    onClick={() => handleBulkAction(action.id)}
                                    className={`inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-md ${action.id === 'delete'
                                        ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                        : `bg-${action.color}-100 text-${action.color}-700 hover:bg-${action.color}-200`
                                        }`}
                                >
                                    <action.icon className="h-4 w-4 mr-2" />
                                    {action.label}
                                </button>
                            ))}
                            <button
                                onClick={() => setSelectedRequests([])}
                                className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 hover:text-gray-900"
                            >
                                <X className="h-4 w-4 mr-1" />
                                Bỏ chọn
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow mb-6">
                <div className="border-b border-gray-200">
                    <nav className="flex -mb-px overflow-x-auto">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`py-4 px-6 text-sm font-medium border-b-2 whitespace-nowrap flex items-center ${activeTab === tab.id
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                <tab.icon className="h-4 w-4 mr-2" />
                                {tab.label}
                                <span className={`ml-2 px-2 py-1 text-xs rounded-full ${activeTab === tab.id
                                    ? 'bg-blue-100 text-blue-600'
                                    : 'bg-gray-100 text-gray-600'
                                    }`}>
                                    {tab.count}
                                </span>
                            </button>
                        ))}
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
                                onChange={e => setSearch(e.target.value)}
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                placeholder="Tìm kiếm theo ID, người dùng, order ID, nền tảng..."
                            />
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex items-center space-x-2">
                            <label className="text-sm text-gray-600 whitespace-nowrap">Nền tảng:</label>
                            <select
                                value={selectedPlatform}
                                onChange={e => setSelectedPlatform(e.target.value)}
                                className="block w-full sm:w-40 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            >
                                {platforms.map(platform => (
                                    <option key={platform.id} value={platform.id}>
                                        {platform.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="flex items-center space-x-2">
                            <label className="text-sm text-gray-600 whitespace-nowrap">Thời gian:</label>
                            <select
                                value={selectedDateRange}
                                onChange={e => setSelectedDateRange(e.target.value)}
                                className="block w-full sm:w-40 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            >
                                {dateRanges.map(range => (
                                    <option key={range.id} value={range.id}>
                                        {range.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="flex space-x-2">
                            <button
                                onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
                                className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                            >
                                <Filter className="h-4 w-4 mr-2" />
                                Lọc nâng cao
                            </button>
                            <button
                                onClick={() => {
                                    setSearch('');
                                    setSelectedPlatform('all');
                                    setSelectedDateRange('all');
                                    setSelectedRequests([]);
                                }}
                                className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                            >
                                <RefreshCw className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Advanced Filters */}
                {showAdvancedFilter && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Số tiền từ
                                </label>
                                <div className="flex space-x-2">
                                    <input
                                        type="number"
                                        placeholder="0"
                                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    />
                                    <span className="flex items-center">₫</span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Đến
                                </label>
                                <div className="flex space-x-2">
                                    <input
                                        type="number"
                                        placeholder="10000000"
                                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    />
                                    <span className="flex items-center">₫</span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Tỷ lệ cashback
                                </label>
                                <select className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                                    <option value="">Tất cả tỷ lệ</option>
                                    <option value="1">1%</option>
                                    <option value="3">3%</option>
                                    <option value="5">5%</option>
                                    <option value="10">10%</option>
                                </select>
                            </div>
                        </div>
                        <div className="mt-4 flex justify-end space-x-2">
                            <button
                                onClick={() => setShowAdvancedFilter(false)}
                                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
                            >
                                Đóng
                            </button>
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">
                                Áp dụng bộ lọc
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div className="text-sm text-gray-600">
                    Tổng cộng: <span className="font-medium">{filteredRequests.length}</span> yêu cầu
                </div>
                <div className="flex space-x-2 mt-2 sm:mt-0">
                    <button
                        onClick={handleExport}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                    >
                        <Download className="h-4 w-4 mr-2" />
                        Xuất Excel
                    </button>
                    <button
                        onClick={() => navigate('/cashback/analytics')}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                    >
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Phân tích
                    </button>
                </div>
            </div>

            {/* Cashback Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-10">
                                    <input
                                        type="checkbox"
                                        checked={selectedRequests.length === filteredRequests.length && filteredRequests.length > 0}
                                        onChange={handleSelectAll}
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Thông tin cashback
                                </th>
                                <th
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                                    onClick={() => handleSort('user')}
                                >
                                    <div className="flex items-center">
                                        Người dùng
                                        <ArrowUpDown className={`h-4 w-4 ml-1 ${sortBy === 'user' ? 'text-blue-500' : 'text-gray-400'}`} />
                                    </div>
                                </th>
                                <th
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                                    onClick={() => handleSort('date')}
                                >
                                    <div className="flex items-center">
                                        Ngày yêu cầu
                                        <ArrowUpDown className={`h-4 w-4 ml-1 ${sortBy === 'date' ? 'text-blue-500' : 'text-gray-400'}`} />
                                    </div>
                                </th>
                                <th
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                                    onClick={() => handleSort('amount')}
                                >
                                    <div className="flex items-center">
                                        Số tiền
                                        <ArrowUpDown className={`h-4 w-4 ml-1 ${sortBy === 'amount' ? 'text-blue-500' : 'text-gray-400'}`} />
                                    </div>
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
                            {filteredRequests.map((request) => (
                                <tr key={request.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <input
                                            type="checkbox"
                                            checked={selectedRequests.includes(request.id)}
                                            onChange={() => handleSelectRequest(request.id)}
                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">{request.id}</div>
                                            <div className="text-sm text-gray-500">Order: {request.orderId}</div>
                                            <div className="mt-1 flex items-center">
                                                <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${request.platformId === 'shopee' ? 'bg-orange-100 text-orange-800' :
                                                    request.platformId === 'lazada' ? 'bg-blue-100 text-blue-800' :
                                                        request.platformId === 'tiki' ? 'bg-red-100 text-red-800' :
                                                            request.platformId === 'traveloka' ? 'bg-green-100 text-green-800' :
                                                                'bg-purple-100 text-purple-800'
                                                    }`}>
                                                    {request.platform}
                                                </span>
                                                <span className="ml-2 text-xs text-gray-500">
                                                    {request.cashbackRate}%
                                                </span>
                                            </div>
                                            <div className="text-xs text-gray-400 mt-1">
                                                Đơn hàng: {request.orderAmount}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                                                <User className="h-4 w-4 text-blue-600" />
                                            </div>
                                            <div className="ml-3">
                                                <div className="text-sm font-medium text-gray-900">{request.user}</div>
                                                <div className="text-sm text-gray-500">ID: {request.userId}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center text-sm text-gray-500">
                                            <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                                            {request.date}
                                        </div>
                                        <div className="text-xs text-gray-400 mt-1">
                                            <Clock4 className="h-3 w-3 inline mr-1" />
                                            {request.estimatedTime}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-lg font-bold text-gray-900">{request.amount}</div>
                                        <div className="text-sm text-gray-500">
                                            Proof: {request.proof === 'uploaded' ? '✅ Đã tải lên' : '❌ Thiếu'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            {getStatusIcon(request.status)}
                                            <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                                                {getStatusLabel(request.status)}
                                            </span>
                                        </div>
                                        {request.notes && (
                                            <div className="text-xs text-gray-500 mt-1 truncate max-w-[120px]" title={request.notes}>
                                                📝 {request.notes}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <div className="flex items-center space-x-2">
                                            <button
                                                onClick={() => handleViewDetail(request.id)}
                                                className="text-blue-600 hover:text-blue-900 p-1"
                                                title="Xem chi tiết"
                                            >
                                                <Eye className="h-4 w-4" />
                                            </button>
                                            {request.status === 'pending' && (
                                                <>
                                                    <button
                                                        onClick={() => handleApprove(request.id)}
                                                        className="text-green-600 hover:text-green-900 p-1"
                                                        title="Duyệt"
                                                    >
                                                        <Check className="h-4 w-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleReject(request.id)}
                                                        className="text-red-600 hover:text-red-900 p-1"
                                                        title="Từ chối"
                                                    >
                                                        <X className="h-4 w-4" />
                                                    </button>
                                                </>
                                            )}
                                            <button
                                                onClick={() => handleEditRequest(request.id)}
                                                className="text-gray-600 hover:text-gray-900 p-1"
                                                title="Chỉnh sửa"
                                            >
                                                <Edit className="h-4 w-4" />
                                            </button>
                                            <button className="text-gray-400 hover:text-gray-600 p-1">
                                                <MoreVertical className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Empty State */}
                {filteredRequests.length === 0 && (
                    <div className="p-12 text-center">
                        <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy yêu cầu cashback</h3>
                        <p className="text-gray-600 mb-6">
                            Không có yêu cầu cashback nào phù hợp với bộ lọc của bạn.
                        </p>
                        <button
                            onClick={() => {
                                setSearch('');
                                setSelectedPlatform('all');
                                setSelectedDateRange('all');
                                setActiveTab('all');
                            }}
                            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                        >
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Xóa bộ lọc
                        </button>
                    </div>
                )}

                {/* Pagination */}
                {filteredRequests.length > 0 && (
                    <div className="px-6 py-4 border-t border-gray-200">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <div className="text-sm text-gray-700 mb-4 sm:mb-0">
                                Hiển thị <span className="font-medium">1</span> đến{' '}
                                <span className="font-medium">{filteredRequests.length}</span> của{' '}
                                <span className="font-medium">{cashbackRequests.length}</span> yêu cầu
                            </div>
                            <div className="flex items-center space-x-2">
                                <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                                    <ChevronLeft className="h-4 w-4 mr-1" />
                                    Trước
                                </button>
                                <button className="inline-flex items-center px-3 py-1.5 border border-blue-500 text-sm font-medium rounded-md text-blue-600 bg-blue-50">
                                    1
                                </button>
                                <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                                    2
                                </button>
                                <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                                    3
                                </button>
                                <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                                    Sau
                                    <ChevronRight className="h-4 w-4 ml-1" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Quick Stats Footer */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center">
                        <Zap className="h-5 w-5 text-blue-500 mr-3" />
                        <div>
                            <p className="text-sm font-medium text-blue-800">Tốc độ xử lý trung bình</p>
                            <p className="text-xl font-bold text-blue-900">4.8 giờ</p>
                        </div>
                    </div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                        <div>
                            <p className="text-sm font-medium text-green-800">Tỷ lệ duyệt thành công</p>
                            <p className="text-xl font-bold text-green-900">89.2%</p>
                        </div>
                    </div>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center">
                        <History className="h-5 w-5 text-yellow-500 mr-3" />
                        <div>
                            <p className="text-sm font-medium text-yellow-800">Cashback đang chờ xử lý</p>
                            <p className="text-xl font-bold text-yellow-900">₫3.8M</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cashback;