import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search,
    Filter,
    Download,
    Plus,
    Edit,
    Trash2,
    Eye,
    ChevronLeft,
    ChevronRight,
    MoreVertical,
    User,
    Mail,
    Phone,
    Calendar,
    CheckCircle,
    XCircle,
    Clock,
    Upload,
    UserPlus,
    ArrowUpDown,
    RefreshCw,
    Ban,
    Check,
    X,
    Users as UsersIcon,
} from 'lucide-react';

interface UserData {
    id: string;
    name: string;
    email: string;
    phone: string;
    joinDate: string;
    status: 'active' | 'inactive' | 'pending' | 'blocked';
    totalSpent: string;
    lastActive: string;
    tier: 'bronze' | 'silver' | 'gold' | 'platinum';
    orders: number;
    avatar?: string;
}

const Users: React.FC = () => {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [selectedTier, setSelectedTier] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
    const [sortBy, setSortBy] = useState<'name' | 'joinDate' | 'totalSpent'>('joinDate');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
    const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
    const [showBulkActions, setShowBulkActions] = useState(false);

    // Mock data extended
    const users: UserData[] = [
        {
            id: 'USR001',
            name: 'Nguyễn Văn A',
            email: 'nguyenvana@email.com',
            phone: '0912345678',
            joinDate: '2023-05-15',
            status: 'active',
            totalSpent: '₫15,200,000',
            lastActive: '2023-10-15 14:30',
            tier: 'gold',
            orders: 24,
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nguyen',
        },
        {
            id: 'USR002',
            name: 'Trần Thị B',
            email: 'tranthib@email.com',
            phone: '0923456789',
            joinDate: '2023-06-20',
            status: 'inactive',
            totalSpent: '₫8,500,000',
            lastActive: '2023-10-10 09:15',
            tier: 'silver',
            orders: 12,
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tran',
        },
        {
            id: 'USR003',
            name: 'Lê Văn C',
            email: 'levanc@email.com',
            phone: '0934567890',
            joinDate: '2023-07-10',
            status: 'pending',
            totalSpent: '₫0',
            lastActive: '2023-10-05 11:20',
            tier: 'bronze',
            orders: 0,
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Le',
        },
        {
            id: 'USR004',
            name: 'Phạm Thị D',
            email: 'phamthid@email.com',
            phone: '0945678901',
            joinDate: '2023-08-05',
            status: 'active',
            totalSpent: '₫23,100,000',
            lastActive: '2023-10-15 16:45',
            tier: 'platinum',
            orders: 42,
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pham',
        },
        {
            id: 'USR005',
            name: 'Hoàng Văn E',
            email: 'hoangvane@email.com',
            phone: '0956789012',
            joinDate: '2023-09-12',
            status: 'blocked',
            totalSpent: '₫12,800,000',
            lastActive: '2023-10-01 10:00',
            tier: 'gold',
            orders: 18,
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hoang',
        },
        {
            id: 'USR006',
            name: 'Vũ Thị F',
            email: 'vuthif@email.com',
            phone: '0967890123',
            joinDate: '2023-10-01',
            status: 'active',
            totalSpent: '₫5,600,000',
            lastActive: '2023-10-15 08:30',
            tier: 'silver',
            orders: 8,
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vu',
        },
    ];

    const statusOptions = [
        { value: 'all', label: 'Tất cả trạng thái' },
        { value: 'active', label: 'Active', color: 'green' },
        { value: 'inactive', label: 'Inactive', color: 'red' },
        { value: 'pending', label: 'Pending', color: 'yellow' },
        { value: 'blocked', label: 'Blocked', color: 'gray' },
    ];

    const tierOptions = [
        { value: 'all', label: 'Tất cả hạng' },
        { value: 'bronze', label: 'Đồng', color: 'orange' },
        { value: 'silver', label: 'Bạc', color: 'gray' },
        { value: 'gold', label: 'Vàng', color: 'yellow' },
        { value: 'platinum', label: 'Bạch kim', color: 'blue' },
    ];

    const bulkActions = [
        { id: 'activate', label: 'Kích hoạt', icon: CheckCircle, color: 'green' },
        { id: 'deactivate', label: 'Vô hiệu hóa', icon: XCircle, color: 'red' },
        { id: 'block', label: 'Chặn', icon: Ban, color: 'gray' },
        { id: 'delete', label: 'Xóa', icon: Trash2, color: 'red' },
        { id: 'export', label: 'Xuất chọn', icon: Download, color: 'blue' },
    ];

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'active':
                return <CheckCircle className="h-4 w-4 text-green-500" />;
            case 'inactive':
                return <XCircle className="h-4 w-4 text-red-500" />;
            case 'pending':
                return <Clock className="h-4 w-4 text-yellow-500" />;
            case 'blocked':
                return <Ban className="h-4 w-4 text-gray-500" />;
            default:
                return null;
        }
    };

    const getTierBadge = (tier: string) => {
        const colors = {
            bronze: 'bg-orange-100 text-orange-800',
            silver: 'bg-gray-100 text-gray-800',
            gold: 'bg-yellow-100 text-yellow-800',
            platinum: 'bg-blue-100 text-blue-800',
        };

        const labels = {
            bronze: 'Đồng',
            silver: 'Bạc',
            gold: 'Vàng',
            platinum: 'Bạch kim',
        };

        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[tier as keyof typeof colors]}`}>
                {labels[tier as keyof typeof labels]}
            </span>
        );
    };

    const handleSort = (column: 'name' | 'joinDate' | 'totalSpent') => {
        if (sortBy === column) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(column);
            setSortOrder('asc');
        }
    };

    const handleSelectUser = (userId: string) => {
        setSelectedUsers(prev =>
            prev.includes(userId)
                ? prev.filter(id => id !== userId)
                : [...prev, userId]
        );
    };

    const handleSelectAll = () => {
        if (selectedUsers.length === users.length) {
            setSelectedUsers([]);
        } else {
            setSelectedUsers(users.map(user => user.id));
        }
    };

    const handleBulkAction = (action: string) => {
        switch (action) {
            case 'activate':
                if (window.confirm(`Kích hoạt ${selectedUsers.length} người dùng đã chọn?`)) {
                    console.log('Activate users:', selectedUsers);
                    setSelectedUsers([]);
                }
                break;
            case 'delete':
                if (window.confirm(`Xóa ${selectedUsers.length} người dùng đã chọn? Hành động này không thể hoàn tác.`)) {
                    console.log('Delete users:', selectedUsers);
                    setSelectedUsers([]);
                }
                break;
            case 'export':
                handleExportSelected();
                break;
            default:
                console.log(`Bulk action: ${action}`, selectedUsers);
                setSelectedUsers([]);
        }
    };

    const handleViewDetail = (userId: string) => {
        navigate(`/users/${userId}`);
    };

    const handleEditUser = (userId: string) => {
        navigate(`/users/${userId}/edit`);
    };

    const handleCreateUser = () => {
        navigate('/users/create');
    };

    const handleImportUsers = () => {
        navigate('/users/import');
    };

    const handleExport = () => {
        console.log('Exporting all users...');
        // In thực tế, gọi API để export
        alert('Đang xuất dữ liệu...');
    };

    const handleExportSelected = () => {
        if (selectedUsers.length === 0) {
            alert('Vui lòng chọn ít nhất một người dùng để xuất');
            return;
        }
        console.log('Exporting selected users:', selectedUsers);
        alert(`Đang xuất ${selectedUsers.length} người dùng đã chọn...`);
    };

    const filteredUsers = users
        .filter(user => {
            if (search) {
                const searchLower = search.toLowerCase();
                return (
                    user.name.toLowerCase().includes(searchLower) ||
                    user.email.toLowerCase().includes(searchLower) ||
                    user.phone.includes(search) ||
                    user.id.toLowerCase().includes(searchLower)
                );
            }
            return true;
        })
        .filter(user => selectedStatus === 'all' || user.status === selectedStatus)
        .filter(user => selectedTier === 'all' || user.tier === selectedTier)
        .sort((a, b) => {
            if (sortBy === 'name') {
                return sortOrder === 'asc'
                    ? a.name.localeCompare(b.name)
                    : b.name.localeCompare(a.name);
            }
            if (sortBy === 'joinDate') {
                return sortOrder === 'asc'
                    ? new Date(a.joinDate).getTime() - new Date(b.joinDate).getTime()
                    : new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime();
            }
            if (sortBy === 'totalSpent') {
                const aValue = parseInt(a.totalSpent.replace(/[^0-9]/g, ''));
                const bValue = parseInt(b.totalSpent.replace(/[^0-9]/g, ''));
                return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
            }
            return 0;
        });

    const totalUsers = users.length;
    const activeUsers = users.filter(u => u.status === 'active').length;
    const pendingUsers = users.filter(u => u.status === 'pending').length;
    const blockedUsers = users.filter(u => u.status === 'blocked').length;

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Quản lý người dùng</h1>
                        <p className="mt-2 text-gray-600">
                            Quản lý và theo dõi tất cả người dùng trong hệ thống
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4 sm:mt-0">
                        <button
                            onClick={handleImportUsers}
                            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            <Upload className="h-4 w-4 mr-2" />
                            Import
                        </button>
                        <button
                            onClick={handleExport}
                            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            <Download className="h-4 w-4 mr-2" />
                            Export
                        </button>
                        <button
                            onClick={handleCreateUser}
                            className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                        >
                            <UserPlus className="h-4 w-4 mr-2" />
                            Thêm người dùng
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="flex items-center">
                        <div className="p-2 rounded-lg bg-blue-100">
                            <UsersIcon className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-gray-600">Tổng người dùng</p>
                            <p className="text-xl font-semibold text-gray-900">{totalUsers}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="flex items-center">
                        <div className="p-2 rounded-lg bg-green-100">
                            <CheckCircle className="h-5 w-5 text-green-600" />
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-gray-600">Active</p>
                            <p className="text-xl font-semibold text-gray-900">{activeUsers}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="flex items-center">
                        <div className="p-2 rounded-lg bg-yellow-100">
                            <Clock className="h-5 w-5 text-yellow-600" />
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-gray-600">Pending</p>
                            <p className="text-xl font-semibold text-gray-900">{pendingUsers}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="flex items-center">
                        <div className="p-2 rounded-lg bg-red-100">
                            <Ban className="h-5 w-5 text-red-600" />
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-gray-600">Blocked</p>
                            <p className="text-xl font-semibold text-gray-900">{blockedUsers}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bulk Actions Bar */}
            {selectedUsers.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center mb-2 sm:mb-0">
                            <CheckCircle className="h-5 w-5 text-blue-500 mr-2" />
                            <span className="text-sm font-medium text-blue-800">
                                Đã chọn {selectedUsers.length} người dùng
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
                                onClick={() => setSelectedUsers([])}
                                className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 hover:text-gray-900"
                            >
                                <X className="h-4 w-4 mr-1" />
                                Bỏ chọn
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                    <div className="lg:col-span-2">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                placeholder="Tìm kiếm theo ID, tên, email, số điện thoại..."
                            />
                        </div>
                    </div>
                    <div>
                        <select
                            value={selectedStatus}
                            onChange={e => setSelectedStatus(e.target.value)}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        >
                            {statusOptions.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="flex space-x-2">
                        <select
                            value={selectedTier}
                            onChange={e => setSelectedTier(e.target.value)}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        >
                            {tierOptions.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                        <button
                            onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
                            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            <Filter className="h-4 w-4" />
                        </button>
                        <button
                            onClick={() => {
                                setSearch('');
                                setSelectedStatus('all');
                                setSelectedTier('all');
                                setSelectedUsers([]);
                            }}
                            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            <RefreshCw className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Advanced Filters */}
                {showAdvancedFilter && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Ngày tham gia từ
                                </label>
                                <input
                                    type="date"
                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Đến ngày
                                </label>
                                <input
                                    type="date"
                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Số đơn hàng từ
                                </label>
                                <input
                                    type="number"
                                    placeholder="0"
                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                />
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

            {/* Users Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-10">
                                    <input
                                        type="checkbox"
                                        checked={selectedUsers.length === users.length}
                                        onChange={handleSelectAll}
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                </th>
                                <th
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                                    onClick={() => handleSort('name')}
                                >
                                    <div className="flex items-center">
                                        Người dùng
                                        <ArrowUpDown className={`h-4 w-4 ml-1 ${sortBy === 'name' ? 'text-blue-500' : 'text-gray-400'}`} />
                                    </div>
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Thông tin liên hệ
                                </th>
                                <th
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                                    onClick={() => handleSort('joinDate')}
                                >
                                    <div className="flex items-center">
                                        Ngày tham gia
                                        <ArrowUpDown className={`h-4 w-4 ml-1 ${sortBy === 'joinDate' ? 'text-blue-500' : 'text-gray-400'}`} />
                                    </div>
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Hạng
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Trạng thái
                                </th>
                                <th
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                                    onClick={() => handleSort('totalSpent')}
                                >
                                    <div className="flex items-center">
                                        Tổng chi tiêu
                                        <ArrowUpDown className={`h-4 w-4 ml-1 ${sortBy === 'totalSpent' ? 'text-blue-500' : 'text-gray-400'}`} />
                                    </div>
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Thao tác
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredUsers.map(user => (
                                <tr key={user.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <input
                                            type="checkbox"
                                            checked={selectedUsers.includes(user.id)}
                                            onChange={() => handleSelectUser(user.id)}
                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden">
                                                {user.avatar ? (
                                                    <img
                                                        src={user.avatar}
                                                        alt={user.name}
                                                        className="h-10 w-10 object-cover"
                                                    />
                                                ) : (
                                                    <User className="h-5 w-5 text-blue-600" />
                                                )}
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                                <div className="text-sm text-gray-500">ID: {user.id}</div>
                                                <div className="text-xs text-gray-400">Đơn: {user.orders}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-900">
                                            <div className="flex items-center">
                                                <Mail className="h-4 w-4 text-gray-400 mr-2" />
                                                <a href={`mailto:${user.email}`} className="hover:text-blue-600">
                                                    {user.email}
                                                </a>
                                            </div>
                                            <div className="flex items-center mt-1">
                                                <Phone className="h-4 w-4 text-gray-400 mr-2" />
                                                <a href={`tel:${user.phone}`} className="hover:text-blue-600">
                                                    {user.phone}
                                                </a>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-500">
                                            <div className="flex items-center">
                                                <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                                                {user.joinDate}
                                            </div>
                                            <div className="text-xs text-gray-400 mt-1">
                                                Active: {user.lastActive.split(' ')[1]}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {getTierBadge(user.tier)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            {getStatusIcon(user.status)}
                                            <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${user.status === 'active' ? 'bg-green-100 text-green-800' :
                                                    user.status === 'inactive' ? 'bg-red-100 text-red-800' :
                                                        user.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                            'bg-gray-100 text-gray-800'
                                                }`}>
                                                {user.status === 'active' ? 'Active' :
                                                    user.status === 'inactive' ? 'Inactive' :
                                                        user.status === 'pending' ? 'Pending' : 'Blocked'}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900">{user.totalSpent}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center space-x-1">
                                            <button
                                                onClick={() => handleViewDetail(user.id)}
                                                className="p-1.5 text-blue-600 hover:text-blue-900 hover:bg-blue-50 rounded-md"
                                                title="Xem chi tiết"
                                            >
                                                <Eye className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => handleEditUser(user.id)}
                                                className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
                                                title="Chỉnh sửa"
                                            >
                                                <Edit className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => {
                                                    if (window.confirm(`Xóa người dùng ${user.name}?`)) {
                                                        console.log('Delete user:', user.id);
                                                    }
                                                }}
                                                className="p-1.5 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-md"
                                                title="Xóa"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                            <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md">
                                                <MoreVertical className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="px-6 py-4 border-t border-gray-200">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div className="text-sm text-gray-700 mb-4 sm:mb-0">
                            Hiển thị <span className="font-medium">1</span> đến{' '}
                            <span className="font-medium">{filteredUsers.length}</span> của{' '}
                            <span className="font-medium">{users.length}</span> người dùng
                        </div>
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                disabled={currentPage === 1}
                                className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronLeft className="h-4 w-4 mr-1" />
                                Trước
                            </button>
                            {[1, 2, 3].map(page => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`inline-flex items-center px-3 py-1.5 border text-sm font-medium rounded-md ${currentPage === page
                                            ? 'border-blue-500 text-blue-600 bg-blue-50'
                                            : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
                                        }`}
                                >
                                    {page}
                                </button>
                            ))}
                            <button className="px-3 py-1.5 text-sm text-gray-700">...</button>
                            <button className="px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                                10
                            </button>
                            <button
                                onClick={() => setCurrentPage(prev => prev + 1)}
                                className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Sau
                                <ChevronRight className="h-4 w-4 ml-1" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Empty State */}
            {filteredUsers.length === 0 && (
                <div className="bg-white rounded-lg shadow p-12 text-center">
                    <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy người dùng</h3>
                    <p className="text-gray-600 mb-6">
                        Không có người dùng nào phù hợp với bộ lọc của bạn. Hãy thử thay đổi tiêu chí tìm kiếm.
                    </p>
                    <button
                        onClick={() => {
                            setSearch('');
                            setSelectedStatus('all');
                            setSelectedTier('all');
                        }}
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                    >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Xóa bộ lọc
                    </button>
                </div>
            )}
        </div>
    );
};

export default Users;