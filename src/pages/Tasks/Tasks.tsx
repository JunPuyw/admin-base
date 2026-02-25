import React, { useState, useEffect } from 'react';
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
import { Link, useNavigate } from 'react-router-dom';
import taskApi, { type RewardTask } from '../../lib/api/taskApi';

interface TaskStats {
    active: number;
    pendingApproval: number;
    completed: number;
    totalParticipants: number;
}

const Tasks: React.FC = () => {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [tasks, setTasks] = useState<RewardTask[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [stats, setStats] = useState<TaskStats>({
        active: 0,
        pendingApproval: 0,
        completed: 0,
        totalParticipants: 0
    });
    const [pagination, setPagination] = useState({
        total: 0,
        currentPage: 1,
        lastPage: 1,
        perPage: 10
    });

    // Khởi tạo với useState để có thể cập nhật
    const [statusFilters, setStatusFilters] = useState([
        { id: 'all', label: 'Tất cả', color: 'gray', count: 0 },
        { id: 'active', label: 'Đang chạy', color: 'green', count: 0 },
        { id: 'inactive', label: 'Tạm dừng', color: 'yellow', count: 0 },
        { id: 'draft', label: 'Nháp', color: 'blue', count: 0 },
    ]);

    const categories = [
        { id: 'all', label: 'Tất cả danh mục', count: 0 },
        { id: 'social', label: 'Mạng xã hội', count: 0 },
        { id: 'content', label: 'Nội dung', count: 0 },
        { id: 'survey', label: 'Khảo sát', count: 0 },
        { id: 'marketing', label: 'Tiếp thị', count: 0 },
        { id: 'other', label: 'Khác', count: 0 },
    ];

    useEffect(() => {
        fetchTasks();
    }, [selectedStatus, selectedCategory, search, pagination.currentPage]);

    const fetchTasks = async () => {
        setLoading(true);
        setError(null);
        try {
            const params: any = {
                page: pagination.currentPage,
                limit: pagination.perPage
            };

            if (selectedStatus !== 'all') {
                params.status = selectedStatus;
            }

            if (selectedCategory !== 'all') {
                params.category = selectedCategory;
            }

            if (search) {
                params.search = search;
            }

            const response = await taskApi.getTasks(params);
            console.log('API Response:', response); // Debug

            // Lấy dữ liệu tasks
            const tasksData = response.data?.data || response.data || [];
            setTasks(tasksData);

            // Cập nhật pagination
            const paginationData = response.data || {};
            setPagination({
                total: paginationData.total || 0,
                currentPage: paginationData.current_page || 1,
                lastPage: paginationData.last_page || 1,
                perPage: paginationData.per_page || pagination.perPage
            });

            // Tính toán stats - Nếu API không trả về, tính từ dữ liệu hiện tại
            const activeCount = tasksData.filter((task: RewardTask) => task.status === 'active').length;
            const draftCount = tasksData.filter((task: RewardTask) => task.status === 'draft').length;
            const inactiveCount = tasksData.filter((task: RewardTask) => task.status === 'inactive').length;

            // Tính tổng số người tham gia từ tất cả tasks
            const totalParticipants = tasksData.reduce((sum: number, task: RewardTask) => {
                return sum + (task.user_reward_tasks_count || 0);
            }, 0);

            // Tính số submission đã approved
            const completedTasks = tasksData.reduce((sum: number, task: RewardTask) => {
                return sum + (task.approved_submissions_count || 0);
            }, 0);

            setStats({
                active: activeCount,
                pendingApproval: 0, // Bạn cần xác định logic tính pending approval
                completed: completedTasks,
                totalParticipants: totalParticipants
            });

            // Cập nhật filter counts
            setStatusFilters([
                { id: 'all', label: 'Tất cả', color: 'gray', count: paginationData.total || 0 },
                { id: 'active', label: 'Đang chạy', color: 'green', count: activeCount },
                { id: 'inactive', label: 'Tạm dừng', color: 'yellow', count: inactiveCount },
                { id: 'draft', label: 'Nháp', color: 'blue', count: draftCount },
            ]);

        } catch (error) {
            console.error('Error fetching tasks:', error);
            setError('Không thể tải danh sách nhiệm vụ. Vui lòng thử lại sau.');
            setTasks([]);
            setPagination({
                total: 0,
                currentPage: 1,
                lastPage: 1,
                perPage: 10
            });
        } finally {
            setLoading(false);
        }
    };

    // Thêm function để fetch thống kê riêng (nếu API hỗ trợ)
    const fetchTaskStats = async () => {
        try {
            const response = await taskApi.getTaskStats();
            if (response.success && response.data) {
                setStats({
                    active: response.data.active || 0,
                    pendingApproval: response.data.pending_approval || 0,
                    completed: response.data.completed || 0,
                    totalParticipants: response.data.total_participants || 0
                });
            }
        } catch (error) {
            console.error('Error fetching task stats:', error);
        }
    };

    // Gọi fetchStats trong useEffect đầu tiên
    useEffect(() => {
        fetchTaskStats();
    }, []);

    const handleDelete = async (id: number) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa nhiệm vụ này?')) {
            return;
        }

        try {
            const response = await taskApi.deleteTask(id);
            if (response.success) {
                alert('Xóa nhiệm vụ thành công');
                fetchTasks();
                fetchTaskStats(); // Cập nhật lại stats sau khi xóa
            } else {
                alert(response.message || 'Không thể xóa nhiệm vụ');
            }
        } catch (error) {
            console.error('Error deleting task:', error);
            alert('Không thể xóa nhiệm vụ. Vui lòng thử lại.');
        }
    };

    const handleToggleStatus = async (id: number) => {
        try {
            const response = await taskApi.toggleTaskStatus(id);
            if (response.success) {
                fetchTasks();
                fetchTaskStats(); // Cập nhật lại stats
            }
        } catch (error) {
            console.error('Error toggling task status:', error);
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'active': return 'Đang chạy';
            case 'inactive': return 'Tạm dừng';
            case 'draft': return 'Nháp';
            default: return 'Không xác định';
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800';
            case 'inactive': return 'bg-yellow-100 text-yellow-800';
            case 'draft': return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getVerificationIcon = (type: string) => {
        switch (type) {
            case 'screenshot': return <Upload className="h-4 w-4" />;
            case 'link_click': return <LinkIcon className="h-4 w-4" />;
            case 'manual': return <FileText className="h-4 w-4" />;
            case 'automatic': return <AlertCircle className="h-4 w-4" />;
            default: return <AlertCircle className="h-4 w-4" />;
        }
    };

    const getVerificationText = (type: string) => {
        switch (type) {
            case 'screenshot': return 'Upload ảnh';
            case 'link_click': return 'Gửi link';
            case 'manual': return 'Nhập text';
            case 'automatic': return 'Tự động';
            default: return 'Không xác định';
        }
    };

    const getRewardTypeText = (type: string) => {
        switch (type) {
            case 'points': return 'Điểm';
            case 'cash': return 'Tiền';
            case 'both': return 'Điểm & Tiền';
            default: return 'Không xác định';
        }
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'Không giới hạn';
        return new Date(dateString).toLocaleDateString('vi-VN');
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setPagination(prev => ({ ...prev, currentPage: 1 }));
        fetchTasks();
    };

    const handleClearFilters = () => {
        setSearch('');
        setSelectedStatus('all');
        setSelectedCategory('all');
        setPagination(prev => ({ ...prev, currentPage: 1 }));
    };

    // Chỉ hiển thị loading khi chưa có data và đang loading
    if (loading && tasks.length === 0 && !error) {
        return (
            <div className="p-6">
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            {/* Hiển thị lỗi nếu có */}
            {error && (
                <div className="mb-4 bg-red-50 border-l-4 border-red-400 p-4 rounded">
                    <div className="flex items-center">
                        <AlertCircle className="h-5 w-5 text-red-400 mr-3" />
                        <div>
                            <p className="text-sm text-red-700">{error}</p>
                            <button
                                onClick={fetchTasks}
                                className="mt-2 text-sm font-medium text-red-700 hover:text-red-800 underline"
                            >
                                Thử lại
                            </button>
                        </div>
                    </div>
                </div>
            )}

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

            {/* Stats - Chỉ hiển thị khi không có lỗi */}
            {!error && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="p-3 rounded-lg bg-green-100">
                                <CheckCircle className="h-6 w-6 text-green-600" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Đang chạy</p>
                                <p className="text-2xl font-semibold text-gray-900">{stats.active}</p>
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
                                <p className="text-2xl font-semibold text-gray-900">{stats.pendingApproval}</p>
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
                                <p className="text-2xl font-semibold text-gray-900">{stats.completed}</p>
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
                                <p className="text-2xl font-semibold text-gray-900">{stats.totalParticipants}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Filters - Chỉ hiển thị khi không có lỗi */}
            {!error && (
                <>
                    <div className="bg-white rounded-lg shadow mb-6">
                        <div className="p-6">
                            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                                {/* Status Filters */}
                                <div className="flex flex-wrap gap-2">
                                    {statusFilters.map((status) => (
                                        <button
                                            key={status.id}
                                            onClick={() => {
                                                setSelectedStatus(status.id);
                                                setPagination(prev => ({ ...prev, currentPage: 1 }));
                                            }}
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
                                    onChange={(e) => {
                                        setSelectedCategory(e.target.value);
                                        setPagination(prev => ({ ...prev, currentPage: 1 }));
                                    }}
                                    className="block w-full lg:w-64 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                >
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Search and Actions */}
                    <div className="bg-white rounded-lg shadow p-6 mb-6">
                        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div className="flex-1">
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Search className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                handleSearch(e);
                                            }
                                        }}
                                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        placeholder="Tìm kiếm nhiệm vụ..."
                                    />
                                </div>
                            </div>
                            <div className="flex space-x-2">
                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                                >
                                    <Search className="h-4 w-4 mr-2" />
                                    Tìm kiếm
                                </button>
                                <button
                                    type="button"
                                    onClick={handleClearFilters}
                                    className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                >
                                    Xóa bộ lọc
                                </button>
                            </div>
                        </form>
                    </div>
                </>
            )}

            {/* Tasks Table - Chỉ hiển thị khi không có lỗi */}
            {!error && (
                <>
                    <div className="bg-white rounded-lg shadow overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Tên nhiệm vụ
                                        </th>
                                        <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Mã
                                        </th>
                                        <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Danh mục
                                        </th>
                                        <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Thời gian
                                        </th>
                                        <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Phần thưởng
                                        </th>
                                        <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Trạng thái
                                        </th>
                                        <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Hành động
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {tasks.length > 0 ? (
                                        tasks.map((task) => (
                                            <tr key={task.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div>
                                                        <div className="text-sm font-medium text-gray-900">{task.name}</div>
                                                        <div className="text-sm text-gray-500 truncate max-w-xs">{task.description}</div>
                                                        <div className="text-xs text-gray-400 mt-1">
                                                            ID: {task.id}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="text-sm text-gray-500 font-mono">{task.code}</div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                        {task.category}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="text-sm text-gray-900">
                                                        <div className="flex items-center">
                                                            <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                                                            {formatDate(task.start_at)}
                                                        </div>
                                                        <div className="flex items-center mt-1">
                                                            <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                                                            {formatDate(task.end_at)}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center">
                                                        <Award className="h-4 w-4 text-yellow-500 mr-1" />
                                                        <span className="text-sm font-semibold text-gray-900">
                                                            {task.reward_amount?.toLocaleString() || 0}
                                                        </span>
                                                        <span className="ml-1 text-xs text-gray-500">
                                                            {getRewardTypeText(task.reward_type)}
                                                        </span>
                                                    </div>
                                                    <div className="mt-1 text-xs text-gray-500">
                                                        {getVerificationText(task.verification_type)}
                                                    </div>
                                                </td>
                                                <td className="px-3 py-2">
                                                    <button
                                                        onClick={() => task.id && handleToggleStatus(task.id)}
                                                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)} hover:opacity-80`}
                                                    >
                                                        {getStatusText(task.status)}
                                                    </button>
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
                                                        <button
                                                            onClick={() => task.id && handleDelete(task.id)}
                                                            className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={7} className="px-6 py-12 text-center">
                                                <div className="text-gray-400 mb-4">
                                                    <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                                    </svg>
                                                </div>
                                                <p className="text-gray-500">Không tìm thấy nhiệm vụ nào</p>
                                                <button
                                                    onClick={handleClearFilters}
                                                    className="mt-2 text-blue-600 hover:text-blue-800 text-sm"
                                                >
                                                    Xóa bộ lọc
                                                </button>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Pagination */}
                    {pagination.total > 0 && tasks.length > 0 && (
                        <div className="mt-6 flex items-center justify-between">
                            <div className="text-sm text-gray-700">
                                Hiển thị <span className="font-medium">{tasks.length}</span> trong{' '}
                                <span className="font-medium">{pagination.total}</span> nhiệm vụ
                            </div>
                            <div className="flex space-x-2">
                                <button
                                    onClick={() => setPagination(prev => ({ ...prev, currentPage: prev.currentPage - 1 }))}
                                    disabled={pagination.currentPage === 1}
                                    className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Trước
                                </button>
                                {Array.from({ length: Math.min(5, pagination.lastPage) }, (_, i) => {
                                    let pageNum;
                                    if (pagination.lastPage <= 5) {
                                        pageNum = i + 1;
                                    } else if (pagination.currentPage <= 3) {
                                        pageNum = i + 1;
                                    } else if (pagination.currentPage >= pagination.lastPage - 2) {
                                        pageNum = pagination.lastPage - 4 + i;
                                    } else {
                                        pageNum = pagination.currentPage - 2 + i;
                                    }
                                    return (
                                        <button
                                            key={pageNum}
                                            onClick={() => setPagination(prev => ({ ...prev, currentPage: pageNum }))}
                                            className={`px-3 py-2 border rounded-md text-sm font-medium ${pagination.currentPage === pageNum
                                                ? 'border-blue-500 text-white bg-blue-600'
                                                : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
                                                }`}
                                        >
                                            {pageNum}
                                        </button>
                                    );
                                })}
                                <button
                                    onClick={() => setPagination(prev => ({ ...prev, currentPage: prev.currentPage + 1 }))}
                                    disabled={pagination.currentPage === pagination.lastPage}
                                    className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Sau
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Tasks;