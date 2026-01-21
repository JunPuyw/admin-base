import React, { useState } from 'react';
import {
    Search,
    Filter,
    Download,
    Plus,
    Edit,
    Trash2,
    Eye,
    Calendar,
    Users,
    Award,
    Clock,
    CheckCircle,
    PauseCircle,
    FileText,
    Link as LinkIcon,
    Upload,
    AlertCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface Task {
    id: string;
    name: string;
    description: string;
    category: string;
    rewardPoints: number;
    maxParticipants: number;
    startDate: string;
    endDate: string;
    status: 'draft' | 'active' | 'paused' | 'completed';
    verificationType: 'link' | 'image' | 'text' | 'admin_url';
    totalCompletions: number;
    userLimit: number;
    rewardType: 'points' | 'money' | 'tokens';
}

const Tasks: React.FC = () => {
    const [search, setSearch] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const statusFilters = [
        { id: 'all', label: 'Tất cả', color: 'gray', count: 24 },
        { id: 'active', label: 'Đang chạy', color: 'green', count: 12 },
        { id: 'paused', label: 'Tạm dừng', color: 'yellow', count: 3 },
        { id: 'draft', label: 'Nháp', color: 'blue', count: 5 },
        { id: 'completed', label: 'Đã kết thúc', color: 'purple', count: 4 },
    ];

    const categories = [
        { id: 'all', label: 'Tất cả danh mục', count: 24 },
        { id: 'social', label: 'Mạng xã hội', count: 8 },
        { id: 'content', label: 'Nội dung', count: 6 },
        { id: 'survey', label: 'Khảo sát', count: 5 },
        { id: 'marketing', label: 'Tiếp thị', count: 3 },
        { id: 'other', label: 'Khác', count: 2 },
    ];

    const tasks: Task[] = [
        {
            id: 'TSK001',
            name: 'Like và Share bài viết trên Facebook',
            description: 'Like fanpage và share bài viết về sản phẩm mới',
            category: 'social',
            rewardPoints: 500,
            maxParticipants: 1000,
            startDate: '2024-01-15',
            endDate: '2024-01-31',
            status: 'active',
            verificationType: 'link',
            totalCompletions: 234,
            userLimit: 1,
            rewardType: 'points',
        },
        {
            id: 'TSK002',
            name: 'Đánh giá sản phẩm trên Shopee',
            description: 'Mua hàng và để lại đánh giá 5 sao',
            category: 'content',
            rewardPoints: 1000,
            maxParticipants: 500,
            startDate: '2024-01-10',
            endDate: '2024-01-25',
            status: 'active',
            verificationType: 'image',
            totalCompletions: 189,
            userLimit: 1,
            rewardType: 'money',
        },
        {
            id: 'TSK003',
            name: 'Tham gia khảo sát người dùng',
            description: 'Hoàn thành bảng khảo sát về trải nghiệm sản phẩm',
            category: 'survey',
            rewardPoints: 300,
            maxParticipants: 300,
            startDate: '2024-01-05',
            endDate: '2024-01-20',
            status: 'paused',
            verificationType: 'text',
            totalCompletions: 150,
            userLimit: 1,
            rewardType: 'points',
        },
        {
            id: 'TSK004',
            name: 'Đăng video review TikTok',
            description: 'Tạo video review sản phẩm trên TikTok',
            category: 'social',
            rewardPoints: 1500,
            maxParticipants: 200,
            startDate: '2024-01-01',
            endDate: '2024-01-15',
            status: 'completed',
            verificationType: 'link',
            totalCompletions: 178,
            userLimit: 1,
            rewardType: 'tokens',
        },
        {
            id: 'TSK005',
            name: 'Thiết kế banner quảng cáo',
            description: 'Thiết kế banner theo yêu cầu',
            category: 'marketing',
            rewardPoints: 2000,
            maxParticipants: 50,
            startDate: '2024-01-20',
            endDate: '2024-02-10',
            status: 'draft',
            verificationType: 'admin_url',
            totalCompletions: 0,
            userLimit: 1,
            rewardType: 'money',
        },
    ];

    const getStatusColor = (status: Task['status']) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800';
            case 'paused': return 'bg-yellow-100 text-yellow-800';
            case 'draft': return 'bg-blue-100 text-blue-800';
            case 'completed': return 'bg-purple-100 text-purple-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusText = (status: Task['status']) => {
        switch (status) {
            case 'active': return 'Đang chạy';
            case 'paused': return 'Tạm dừng';
            case 'draft': return 'Nháp';
            case 'completed': return 'Đã kết thúc';
            default: return 'Không xác định';
        }
    };

    const getVerificationIcon = (type: Task['verificationType']) => {
        switch (type) {
            case 'link': return <LinkIcon className="h-4 w-4" />;
            case 'image': return <Upload className="h-4 w-4" />;
            case 'text': return <FileText className="h-4 w-4" />;
            case 'admin_url': return <AlertCircle className="h-4 w-4" />;
        }
    };

    const getVerificationText = (type: Task['verificationType']) => {
        switch (type) {
            case 'link': return 'Gửi link';
            case 'image': return 'Upload ảnh';
            case 'text': return 'Nhập text';
            case 'admin_url': return 'Admin kiểm tra';
        }
    };

    const getRewardTypeText = (type: Task['rewardType']) => {
        switch (type) {
            case 'points': return 'Điểm';
            case 'money': return 'Tiền';
            case 'tokens': return 'Tokens';
        }
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Quản lý Nhiệm vụ</h1>
                        <p className="mt-2 text-gray-600">
                            Tạo và quản lý các nhiệm vụ cho người dùng thực hiện
                        </p>
                    </div>
                    <Link
                        to="/tasks/create"
                        className="mt-4 sm:mt-0 inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        Tạo nhiệm vụ mới
                    </Link>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-green-100">
                            <CheckCircle className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Đang chạy</p>
                            <p className="text-2xl font-semibold text-gray-900">12</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-yellow-100">
                            <Clock className="h-6 w-6 text-yellow-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Đang chờ duyệt</p>
                            <p className="text-2xl font-semibold text-gray-900">156</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-blue-100">
                            <Award className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Đã hoàn thành</p>
                            <p className="text-2xl font-semibold text-gray-900">1,234</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-purple-100">
                            <Users className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Người tham gia</p>
                            <p className="text-2xl font-semibold text-gray-900">3,456</p>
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
                                        ? `bg-${status.color}-100 text-${status.color}-800 border border-${status.color}-300`
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    {status.label}
                                    <span className={`ml-2 px-2 py-1 text-xs rounded-full ${selectedStatus === status.id
                                        ? `bg-${status.color}-200`
                                        : 'bg-gray-200'
                                        }`}>
                                        {status.count}
                                    </span>
                                </button>
                            ))}
                        </div>

                        {/* Category Filter */}
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="block w-full lg:w-64 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        >
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.label} ({category.count})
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
                                placeholder="Tìm kiếm nhiệm vụ..."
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
                            Xuất báo cáo
                        </button>
                    </div>
                </div>
            </div>

            {/* Tasks Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Tên nhiệm vụ
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Danh mục
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Thời gian
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Tham gia
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Kiểm tra
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Phần thưởng
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Trạng thái
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Hành động
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {tasks.map((task) => (
                                <tr key={task.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div>
                                            <div className="text-sm font-medium text-gray-900">{task.name}</div>
                                            <div className="text-sm text-gray-500 truncate max-w-xs">{task.description}</div>
                                            <div className="text-xs text-gray-400 mt-1">ID: {task.id}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                            {task.category === 'social' ? 'Mạng xã hội' :
                                                task.category === 'content' ? 'Nội dung' :
                                                    task.category === 'survey' ? 'Khảo sát' :
                                                        task.category === 'marketing' ? 'Tiếp thị' : 'Khác'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-900">
                                            <div className="flex items-center">
                                                <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                                                Bắt đầu: {task.startDate}
                                            </div>
                                            <div className="flex items-center mt-1">
                                                <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                                                Kết thúc: {task.endDate}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm">
                                            <div className="text-gray-900">
                                                {task.totalCompletions}/{task.maxParticipants}
                                            </div>
                                            <div className="text-gray-500 text-xs">
                                                Mỗi user: {task.userLimit} lần
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center text-sm text-gray-900">
                                            {getVerificationIcon(task.verificationType)}
                                            <span className="ml-2">{getVerificationText(task.verificationType)}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <Award className="h-4 w-4 text-yellow-500 mr-1" />
                                            <span className="text-sm font-semibold text-gray-900">
                                                {task.rewardPoints.toLocaleString()}
                                            </span>
                                            <span className="ml-1 text-xs text-gray-500">
                                                {getRewardTypeText(task.rewardType)}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                                            {getStatusText(task.status)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center space-x-2">
                                            <Link
                                                to={`/tasks/${task.id}`}
                                                className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded"
                                            >
                                                <Eye className="h-4 w-4" />
                                            </Link>
                                            <Link
                                                to={`/tasks/${task.id}/edit`}
                                                className="p-1 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded"
                                            >
                                                <Edit className="h-4 w-4" />
                                            </Link>
                                            <button className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded">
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

            {/* Pagination */}
            <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                    Hiển thị <span className="font-medium">1</span> đến <span className="font-medium">5</span> của{' '}
                    <span className="font-medium">24</span> nhiệm vụ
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
                        3
                    </button>
                    <button className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                        Sau
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Tasks;