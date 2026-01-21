import React, { useState } from 'react';
import {
    Search,
    Filter,
    Plus,
    Edit,
    Trash2,
    Eye,
    UserPlus,
    Shield,
    Mail,
    Phone,
    Calendar,
    CheckCircle,
    XCircle,
    MoreVertical,
    Key,
    Lock,
    Unlock,
    Download,
    Upload,
    RefreshCw,
} from 'lucide-react';

const AdminManagement: React.FC = () => {
    const [search, setSearch] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [selectedRole, setSelectedRole] = useState('all');
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedAdmin, setSelectedAdmin] = useState<any>(null);
    const [showPermissionsModal, setShowPermissionsModal] = useState(false);

    // Form state for adding/editing admin
    const [adminForm, setAdminForm] = useState({
        fullName: '',
        email: '',
        phone: '',
        username: '',
        role: 'admin',
        department: '',
        permissions: {
            tasks: {
                view: true,
                create: false,
                edit: false,
                delete: false,
            },
            users: {
                view: false,
                create: false,
                edit: false,
                delete: false,
            },
            admins: {
                view: false,
                create: false,
                edit: false,
                delete: false,
            },
            reports: {
                view: false,
                create: false,
                export: false,
            },
            system: {
                settings: false,
                logs: false,
            }
        }
    });

    const statusFilters = [
        { id: 'all', label: 'Tất cả', count: 12 },
        { id: 'active', label: 'Đang hoạt động', count: 9 },
        { id: 'inactive', label: 'Chưa kích hoạt', count: 2 },
        { id: 'suspended', label: 'Tạm khóa', count: 1 },
    ];

    const roleFilters = [
        { id: 'all', label: 'Tất cả vai trò', count: 12 },
        { id: 'super_admin', label: 'Super Admin', count: 1 },
        { id: 'admin', label: 'Admin', count: 8 },
        { id: 'moderator', label: 'Moderator', count: 3 },
    ];

    const departmentOptions = [
        'Quản trị hệ thống',
        'Quản lý nhiệm vụ',
        'Quản lý người dùng',
        'Hỗ trợ kỹ thuật',
        'Phân tích dữ liệu',
        'Marketing',
    ];

    const permissionCategories = [
        {
            id: 'tasks',
            label: 'Quản lý nhiệm vụ',
            permissions: [
                { id: 'view', label: 'Xem nhiệm vụ' },
                { id: 'create', label: 'Tạo nhiệm vụ' },
                { id: 'edit', label: 'Chỉnh sửa nhiệm vụ' },
                { id: 'delete', label: 'Xóa nhiệm vụ' },
            ]
        },
        {
            id: 'users',
            label: 'Quản lý người dùng',
            permissions: [
                { id: 'view', label: 'Xem người dùng' },
                { id: 'create', label: 'Tạo người dùng' },
                { id: 'edit', label: 'Chỉnh sửa người dùng' },
                { id: 'delete', label: 'Xóa người dùng' },
            ]
        },
        {
            id: 'admins',
            label: 'Quản lý admin',
            permissions: [
                { id: 'view', label: 'Xem admin' },
                { id: 'create', label: 'Tạo admin' },
                { id: 'edit', label: 'Chỉnh sửa admin' },
                { id: 'delete', label: 'Xóa admin' },
            ]
        },
        {
            id: 'reports',
            label: 'Báo cáo',
            permissions: [
                { id: 'view', label: 'Xem báo cáo' },
                { id: 'create', label: 'Tạo báo cáo' },
                { id: 'export', label: 'Xuất báo cáo' },
            ]
        },
        {
            id: 'system',
            label: 'Hệ thống',
            permissions: [
                { id: 'settings', label: 'Cài đặt hệ thống' },
                { id: 'logs', label: 'Xem nhật ký hệ thống' },
            ]
        }
    ];

    const admins = [
        {
            id: 'ADM001',
            avatar: 'https://via.placeholder.com/40',
            fullName: 'Nguyễn Văn Super Admin',
            email: 'superadmin@company.com',
            phone: '+84 901 234 567',
            username: 'super_admin',
            role: 'super_admin',
            department: 'Quản trị hệ thống',
            joinDate: '2022-01-15',
            lastLogin: '2024-01-15 14:30:00',
            status: 'active',
            permissions: 'Toàn quyền',
            createdBy: 'System',
        },
        {
            id: 'ADM002',
            avatar: 'https://via.placeholder.com/40',
            fullName: 'Trần Thị Admin',
            email: 'admin1@company.com',
            phone: '+84 902 345 678',
            username: 'admin1',
            role: 'admin',
            department: 'Quản lý nhiệm vụ',
            joinDate: '2022-03-20',
            lastLogin: '2024-01-15 10:20:00',
            status: 'active',
            permissions: 'Quản lý nhiệm vụ',
            createdBy: 'ADM001',
        },
        {
            id: 'ADM003',
            avatar: 'https://via.placeholder.com/40',
            fullName: 'Lê Văn Moderator',
            email: 'mod1@company.com',
            phone: '+84 903 456 789',
            username: 'mod1',
            role: 'moderator',
            department: 'Quản lý người dùng',
            joinDate: '2022-05-10',
            lastLogin: '2024-01-14 16:45:00',
            status: 'active',
            permissions: 'Quản lý người dùng',
            createdBy: 'ADM001',
        },
        {
            id: 'ADM004',
            avatar: 'https://via.placeholder.com/40',
            fullName: 'Phạm Thị Technical',
            email: 'tech1@company.com',
            phone: '+84 904 567 890',
            username: 'tech1',
            role: 'admin',
            department: 'Hỗ trợ kỹ thuật',
            joinDate: '2022-07-05',
            lastLogin: '2024-01-14 09:15:00',
            status: 'active',
            permissions: 'Hạn chế',
            createdBy: 'ADM001',
        },
        {
            id: 'ADM005',
            avatar: 'https://via.placeholder.com/40',
            fullName: 'Hoàng Văn Inactive',
            email: 'inactive@company.com',
            phone: '+84 905 678 901',
            username: 'inactive1',
            role: 'admin',
            department: 'Phân tích dữ liệu',
            joinDate: '2022-09-15',
            lastLogin: '2023-12-01 11:30:00',
            status: 'inactive',
            permissions: 'Chưa cấp quyền',
            createdBy: 'ADM001',
        },
        {
            id: 'ADM006',
            avatar: 'https://via.placeholder.com/40',
            fullName: 'Đỗ Thị Suspended',
            email: 'suspended@company.com',
            phone: '+84 906 789 012',
            username: 'suspended1',
            role: 'admin',
            department: 'Marketing',
            joinDate: '2022-11-20',
            lastLogin: '2024-01-10 13:20:00',
            status: 'suspended',
            permissions: 'Đã bị thu hồi',
            createdBy: 'ADM001',
        },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800';
            case 'inactive': return 'bg-yellow-100 text-yellow-800';
            case 'suspended': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'active': return 'Đang hoạt động';
            case 'inactive': return 'Chưa kích hoạt';
            case 'suspended': return 'Tạm khóa';
            default: return 'Không xác định';
        }
    };

    const getRoleColor = (role: string) => {
        switch (role) {
            case 'super_admin': return 'bg-purple-100 text-purple-800';
            case 'admin': return 'bg-blue-100 text-blue-800';
            case 'moderator': return 'bg-green-100 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getRoleText = (role: string) => {
        switch (role) {
            case 'super_admin': return 'Super Admin';
            case 'admin': return 'Admin';
            case 'moderator': return 'Moderator';
            default: return 'Không xác định';
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setAdminForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePermissionChange = (category: string, permission: string, value: boolean) => {
        setAdminForm(prev => ({
            ...prev,
            permissions: {
                ...prev.permissions,
                [category]: {
                    ...prev.permissions[category as keyof typeof prev.permissions],
                    [permission]: value
                }
            }
        }));
    };

    const handleAddAdmin = () => {
        console.log('Adding admin:', adminForm);
        // In real app, send API request here
        setShowAddModal(false);
        resetForm();
    };

    const handleEditAdmin = () => {
        console.log('Editing admin:', adminForm);
        // In real app, send API request here
        setShowEditModal(false);
        resetForm();
    };

    const handleDeleteAdmin = (adminId: string) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa admin này?')) {
            console.log('Deleting admin:', adminId);
            // In real app, send API request here
        }
    };

    const handleToggleStatus = (adminId: string, currentStatus: string) => {
        const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
        console.log(`Changing admin ${adminId} status to: ${newStatus}`);
        // In real app, send API request here
    };

    const resetForm = () => {
        setAdminForm({
            fullName: '',
            email: '',
            phone: '',
            username: '',
            role: 'admin',
            department: '',
            permissions: {
                tasks: {
                    view: true,
                    create: false,
                    edit: false,
                    delete: false,
                },
                users: {
                    view: false,
                    create: false,
                    edit: false,
                    delete: false,
                },
                admins: {
                    view: false,
                    create: false,
                    edit: false,
                    delete: false,
                },
                reports: {
                    view: false,
                    create: false,
                    export: false,
                },
                system: {
                    settings: false,
                    logs: false,
                }
            }
        });
    };

    const openEditModal = (admin: any) => {
        setSelectedAdmin(admin);
        setAdminForm({
            fullName: admin.fullName,
            email: admin.email,
            phone: admin.phone,
            username: admin.username,
            role: admin.role,
            department: admin.department,
            permissions: admin.permissions || {
                tasks: { view: true, create: false, edit: false, delete: false },
                users: { view: false, create: false, edit: false, delete: false },
                admins: { view: false, create: false, edit: false, delete: false },
                reports: { view: false, create: false, export: false },
                system: { settings: false, logs: false }
            }
        });
        setShowEditModal(true);
    };

    const openPermissionsModal = (admin: any) => {
        setSelectedAdmin(admin);
        setShowPermissionsModal(true);
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Quản lý Quản trị viên</h1>
                        <p className="mt-2 text-gray-600">
                            Quản lý tài khoản và phân quyền cho quản trị viên
                        </p>
                    </div>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="mt-4 sm:mt-0 inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                    >
                        <UserPlus className="h-4 w-4 mr-2" />
                        Thêm Admin mới
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-blue-100">
                            <Shield className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Tổng Admin</p>
                            <p className="text-2xl font-semibold text-gray-900">12</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-green-100">
                            <CheckCircle className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Đang hoạt động</p>
                            <p className="text-2xl font-semibold text-gray-900">9</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-purple-100">
                            <Shield className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Super Admin</p>
                            <p className="text-2xl font-semibold text-gray-900">1</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-yellow-100">
                            <RefreshCw className="h-6 w-6 text-yellow-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Hoạt động 24h</p>
                            <p className="text-2xl font-semibold text-gray-900">6</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow mb-6">
                <div className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        {/* Status Filters */}
                        <div className="flex flex-wrap gap-2">
                            {statusFilters.map((status) => (
                                <button
                                    key={status.id}
                                    onClick={() => setSelectedStatus(status.id)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedStatus === status.id
                                        ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    {status.label}
                                    <span className={`ml-2 px-2 py-1 text-xs rounded-full ${selectedStatus === status.id
                                        ? 'bg-blue-200'
                                        : 'bg-gray-200'
                                        }`}>
                                        {status.count}
                                    </span>
                                </button>
                            ))}
                        </div>

                        {/* Role Filter */}
                        <select
                            value={selectedRole}
                            onChange={(e) => setSelectedRole(e.target.value)}
                            className="block w-full lg:w-64 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        >
                            {roleFilters.map((role) => (
                                <option key={role.id} value={role.id}>
                                    {role.label} ({role.count})
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Search and Actions */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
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
                                placeholder="Tìm kiếm admin theo tên, email, username..."
                            />
                        </div>
                    </div>
                    <div className="flex space-x-2">
                        <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                            <Filter className="h-4 w-4 mr-2" />
                            Lọc nâng cao
                        </button>
                        <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                            <Download className="h-4 w-4 mr-2" />
                            Xuất Excel
                        </button>
                        <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                            <Upload className="h-4 w-4 mr-2" />
                            Import
                        </button>
                    </div>
                </div>
            </div>

            {/* Admins Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Quản trị viên
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Vai trò & Phòng ban
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Thông tin liên hệ
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Trạng thái
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Quyền hạn
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Hành động
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {admins.map((admin) => (
                                <tr key={admin.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <img
                                                src={admin.avatar}
                                                alt={admin.fullName}
                                                className="h-10 w-10 rounded-full"
                                            />
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">{admin.fullName}</div>
                                                <div className="text-sm text-gray-500">
                                                    @{admin.username}
                                                </div>
                                                <div className="text-xs text-gray-400 mt-1">
                                                    ID: {admin.id}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-2">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(admin.role)}`}>
                                                {getRoleText(admin.role)}
                                            </span>
                                            <div className="text-sm text-gray-900">{admin.department}</div>
                                            <div className="text-xs text-gray-500">
                                                Tham gia: {new Date(admin.joinDate).toLocaleDateString('vi-VN')}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            <div className="flex items-center text-sm text-gray-900">
                                                <Mail className="h-4 w-4 text-gray-400 mr-2" />
                                                {admin.email}
                                            </div>
                                            <div className="flex items-center text-sm text-gray-900">
                                                <Phone className="h-4 w-4 text-gray-400 mr-2" />
                                                {admin.phone}
                                            </div>
                                            <div className="text-xs text-gray-500">
                                                Đăng nhập: {new Date(admin.lastLogin).toLocaleString('vi-VN')}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(admin.status)}`}>
                                                {getStatusText(admin.status)}
                                            </span>
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1">
                                            Được tạo bởi: {admin.createdBy}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-900">{admin.permissions}</div>
                                        <button
                                            onClick={() => openPermissionsModal(admin)}
                                            className="mt-1 text-xs text-blue-600 hover:text-blue-800"
                                        >
                                            Quản lý quyền
                                        </button>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center space-x-2">
                                            <button
                                                onClick={() => openEditModal(admin)}
                                                className="p-1 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded"
                                            >
                                                <Edit className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => handleToggleStatus(admin.id, admin.status)}
                                                className="p-1 text-gray-400 hover:text-yellow-600 hover:bg-yellow-50 rounded"
                                            >
                                                {admin.status === 'active' ? (
                                                    <Lock className="h-4 w-4" />
                                                ) : (
                                                    <Unlock className="h-4 w-4" />
                                                )}
                                            </button>
                                            <button
                                                onClick={() => handleDeleteAdmin(admin.id)}
                                                className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                            <button className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded">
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
                    <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-700">
                            Hiển thị <span className="font-medium">1</span> đến <span className="font-medium">6</span> của{' '}
                            <span className="font-medium">12</span> admin
                        </div>
                        <div className="flex space-x-2">
                            <button className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                Trước
                            </button>
                            <button className="px-3 py-2 border border-blue-500 rounded-md text-sm font-medium text-white bg-blue-600">
                                1
                            </button>
                            <button className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                2
                            </button>
                            <button className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                Sau
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Admin Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-gray-900">Thêm Admin mới</h2>
                                <button
                                    onClick={() => {
                                        setShowAddModal(false);
                                        resetForm();
                                    }}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <XCircle className="h-6 w-6" />
                                </button>
                            </div>

                            <form onSubmit={(e) => { e.preventDefault(); handleAddAdmin(); }}>
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Họ và tên *
                                            </label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                value={adminForm.fullName}
                                                onChange={handleInputChange}
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email *
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={adminForm.email}
                                                onChange={handleInputChange}
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Số điện thoại
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={adminForm.phone}
                                                onChange={handleInputChange}
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Username *
                                            </label>
                                            <input
                                                type="text"
                                                name="username"
                                                value={adminForm.username}
                                                onChange={handleInputChange}
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Vai trò *
                                            </label>
                                            <select
                                                name="role"
                                                value={adminForm.role}
                                                onChange={handleInputChange}
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            >
                                                <option value="admin">Admin</option>
                                                <option value="moderator">Moderator</option>
                                                <option value="support" disabled>Support (Super Admin only)</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Phòng ban
                                            </label>
                                            <select
                                                name="department"
                                                value={adminForm.department}
                                                onChange={handleInputChange}
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            >
                                                <option value="">Chọn phòng ban</option>
                                                {departmentOptions.map((dept) => (
                                                    <option key={dept} value={dept}>{dept}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-3">
                                            Quyền hạn cơ bản
                                        </label>
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <p className="text-sm text-gray-600 mb-3">
                                                Mật khẩu sẽ được gửi đến email của admin. Admin có thể đổi mật khẩu sau khi đăng nhập lần đầu.
                                            </p>
                                            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {permissionCategories.slice(0, 2).map((category) => (
                                                    <div key={category.id} className="space-y-2">
                                                        <h4 className="text-sm font-medium text-gray-900">{category.label}</h4>
                                                        {category.permissions.map((permission) => (
                                                            <label key={permission.id} className="flex items-center">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={adminForm.permissions[category.id as keyof typeof adminForm.permissions]?.[permission.id as keyof typeof adminForm.permissions[category.id as keyof typeof adminForm.permissions]]}
                                                                onChange={(e) => handlePermissionChange(category.id, permission.id, e.target.checked)}
                                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                                />
                                                                <span className="ml-2 text-sm text-gray-700">
                                                                    {permission.label}
                                                                </span>
                                                            </label>
                                                        ))}
                                                    </div>
                                                ))}
                                            </div> */}
                                        </div>
                                    </div>

                                    <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShowAddModal(false);
                                                resetForm();
                                            }}
                                            className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                        >
                                            Hủy
                                        </button>
                                        <button
                                            type="submit"
                                            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                                        >
                                            Tạo tài khoản
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Admin Modal */}
            {showEditModal && selectedAdmin && (
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-gray-900">Chỉnh sửa Admin</h2>
                                <button
                                    onClick={() => setShowEditModal(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <XCircle className="h-6 w-6" />
                                </button>
                            </div>

                            <form onSubmit={(e) => { e.preventDefault(); handleEditAdmin(); }}>
                                <div className="space-y-6">
                                    <div className="flex items-center space-x-4 mb-6">
                                        <img
                                            src={selectedAdmin.avatar}
                                            alt={selectedAdmin.fullName}
                                            className="h-16 w-16 rounded-full"
                                        />
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-900">{selectedAdmin.fullName}</h3>
                                            <p className="text-sm text-gray-600">ID: {selectedAdmin.id}</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Họ và tên *
                                            </label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                value={adminForm.fullName}
                                                onChange={handleInputChange}
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email *
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={adminForm.email}
                                                onChange={handleInputChange}
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Số điện thoại
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={adminForm.phone}
                                                onChange={handleInputChange}
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Vai trò *
                                            </label>
                                            <select
                                                name="role"
                                                value={adminForm.role}
                                                onChange={handleInputChange}
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            >
                                                <option value="admin">Admin</option>
                                                <option value="moderator">Moderator</option>
                                                <option value="support">Support</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Phòng ban
                                        </label>
                                        <select
                                            name="department"
                                            value={adminForm.department}
                                            onChange={handleInputChange}
                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        >
                                            <option value="">Chọn phòng ban</option>
                                            {departmentOptions.map((dept) => (
                                                <option key={dept} value={dept}>{dept}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                                        <button
                                            type="button"
                                            onClick={() => setShowEditModal(false)}
                                            className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                        >
                                            Hủy
                                        </button>
                                        <button
                                            type="submit"
                                            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                                        >
                                            Cập nhật
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Permissions Management Modal */}
            {showPermissionsModal && selectedAdmin && (
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900">Quản lý Quyền hạn</h2>
                                    <p className="text-sm text-gray-600 mt-1">
                                        {selectedAdmin.fullName} (@{selectedAdmin.username})
                                    </p>
                                </div>
                                <button
                                    onClick={() => setShowPermissionsModal(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <XCircle className="h-6 w-6" />
                                </button>
                            </div>

                            <div className="space-y-6">
                                {/* Quick Permission Presets */}
                                <div>
                                    <h3 className="text-md font-medium text-gray-900 mb-3">Mẫu quyền nhanh</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                                        <button className="px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 text-center">
                                            Chỉ xem
                                        </button>
                                        <button className="px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 text-center">
                                            Quản lý nhiệm vụ
                                        </button>
                                        <button className="px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 text-center">
                                            Quản lý người dùng
                                        </button>
                                        <button className="px-4 py-3 border border-blue-300 rounded-md text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 text-center">
                                            Quản trị cơ bản
                                        </button>
                                    </div>
                                </div>

                                {/* Detailed Permissions */}
                                <div>
                                    <h3 className="text-md font-medium text-gray-900 mb-4">Quyền chi tiết</h3>
                                    <div className="space-y-6">
                                        {permissionCategories.map((category) => (
                                            <div key={category.id} className="border border-gray-200 rounded-lg p-4">
                                                <div className="flex items-center justify-between mb-3">
                                                    <h4 className="text-sm font-semibold text-gray-900">{category.label}</h4>
                                                    <div className="flex items-center space-x-2">
                                                        <button className="text-xs text-blue-600 hover:text-blue-800">
                                                            Chọn tất cả
                                                        </button>
                                                        <button className="text-xs text-gray-600 hover:text-gray-800">
                                                            Bỏ chọn tất cả
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                                                    {category.permissions.map((permission) => (
                                                        <label key={permission.id} className="flex items-center p-3 border border-gray-200 rounded hover:bg-gray-50">
                                                            <input
                                                                type="checkbox"
                                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                            />
                                                            <span className="ml-3 text-sm text-gray-700">
                                                                {permission.label}
                                                            </span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Special Permissions */}
                                <div className="border border-gray-200 rounded-lg p-4 bg-yellow-50">
                                    <h3 className="text-md font-medium text-gray-900 mb-3 flex items-center">
                                        <Shield className="h-5 w-5 text-yellow-600 mr-2" />
                                        Quyền đặc biệt (Chỉ Super Admin)
                                    </h3>
                                    <div className="space-y-2">
                                        <label className="flex items-center p-3 border border-yellow-200 rounded bg-white">
                                            <input
                                                type="checkbox"
                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                disabled={selectedAdmin.role !== 'super_admin'}
                                            />
                                            <div className="ml-3">
                                                <div className="text-sm font-medium text-gray-900">Tạo Admin mới</div>
                                                <div className="text-xs text-gray-500">Có thể tạo tài khoản admin mới</div>
                                            </div>
                                        </label>
                                        <label className="flex items-center p-3 border border-yellow-200 rounded bg-white">
                                            <input
                                                type="checkbox"
                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                disabled={selectedAdmin.role !== 'super_admin'}
                                            />
                                            <div className="ml-3">
                                                <div className="text-sm font-medium text-gray-900">Xóa Admin</div>
                                                <div className="text-xs text-gray-500">Có thể xóa tài khoản admin khác</div>
                                            </div>
                                        </label>
                                        <label className="flex items-center p-3 border border-yellow-200 rounded bg-white">
                                            <input
                                                type="checkbox"
                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                disabled={selectedAdmin.role !== 'super_admin'}
                                            />
                                            <div className="ml-3">
                                                <div className="text-sm font-medium text-gray-900">Cấu hình hệ thống</div>
                                                <div className="text-xs text-gray-500">Thay đổi cài đặt hệ thống</div>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                                    <div className="text-sm text-gray-600">
                                        <p className="font-medium">Tổng quyền được cấp: 8/24</p>
                                        <p className="text-xs">Cập nhật lần cuối: {new Date().toLocaleString('vi-VN')}</p>
                                    </div>
                                    <div className="flex space-x-3">
                                        <button
                                            onClick={() => setShowPermissionsModal(false)}
                                            className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                        >
                                            Hủy
                                        </button>
                                        <button className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                                            Lưu quyền
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminManagement;