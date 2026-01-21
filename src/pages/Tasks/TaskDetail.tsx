import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ChevronLeft,
    Edit,
    Trash2,
    Eye,
    Calendar,
    Users,
    Award,
    Clock,
    CheckCircle,
    XCircle,
    AlertCircle,
    Download,
    Link as LinkIcon,
    Upload,
    FileText,
} from 'lucide-react';

const TaskDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview');

    // Mock data - in real app, fetch from API
    const task = {
        id: id || 'TSK001',
        name: 'Like và Share bài viết trên Facebook',
        description: 'Like fanpage và share bài viết về sản phẩm mới đến ít nhất 50 người bạn',
        category: 'social',
        rewardPoints: 500,
        maxParticipants: 1000,
        currentParticipants: 756,
        startDate: '2024-01-15 09:00:00',
        endDate: '2024-01-31 23:59:59',
        status: 'active',
        verificationType: 'link',
        totalCompletions: 234,
        pendingApproval: 45,
        rejected: 12,
        userLimit: 1,
        rewardType: 'points',
        rewardAmount: 500,
        rewardTime: 'after_approval',
        instructions: `1. Truy cập fanpage của chúng tôi: https://facebook.com/example\n2. Like và theo dõi fanpage\n3. Share bài viết ghim trên fanpage\n4. Đặt chế độ công khai\n5. Để lại comment "Đã hoàn thành"`,
        relatedLinks: [
            'https://facebook.com/example',
            'https://example.com/guidelines',
        ],
        verificationInstruction: 'Gửi link bài viết đã share (bài viết phải ở chế độ công khai)',
        createdAt: '2024-01-10 14:30:00',
        createdBy: 'Admin User',
    };

    const submissions = [
        {
            id: 'SUB001',
            userId: 'USER001',
            userName: 'Nguyễn Văn A',
            userAvatar: 'https://via.placeholder.com/40',
            submittedAt: '2024-01-16 10:30:00',
            status: 'approved',
            proof: 'https://facebook.com/post/123',
            rewardGiven: true,
        },
        {
            id: 'SUB002',
            userId: 'USER002',
            userName: 'Trần Thị B',
            userAvatar: 'https://via.placeholder.com/40',
            submittedAt: '2024-01-16 11:15:00',
            status: 'pending',
            proof: 'https://facebook.com/post/124',
            rewardGiven: false,
        },
        {
            id: 'SUB003',
            userId: 'USER003',
            userName: 'Lê Văn C',
            userAvatar: 'https://via.placeholder.com/40',
            submittedAt: '2024-01-16 12:00:00',
            status: 'rejected',
            proof: 'https://facebook.com/post/125',
            reason: 'Bài share không công khai',
            rewardGiven: false,
        },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800';
            case 'paused': return 'bg-yellow-100 text-yellow-800';
            case 'draft': return 'bg-blue-100 text-blue-800';
            case 'completed': return 'bg-purple-100 text-purple-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'active': return 'Đang chạy';
            case 'paused': return 'Tạm dừng';
            case 'draft': return 'Nháp';
            case 'completed': return 'Đã kết thúc';
            default: return 'Không xác định';
        }
    };

    const getVerificationIcon = (type: string) => {
        switch (type) {
            case 'link': return <LinkIcon className="h-4 w-4" />;
            case 'image': return <Upload className="h-4 w-4" />;
            case 'text': return <FileText className="h-4 w-4" />;
            case 'admin_url': return <AlertCircle className="h-4 w-4" />;
            default: return null;
        }
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <button
                            onClick={() => navigate('/tasks')}
                            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-2"
                        >
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            Quay lại danh sách
                        </button>
                        <div className="flex items-center space-x-4">
                            <h1 className="text-2xl font-bold text-gray-900">{task.name}</h1>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                                {getStatusText(task.status)}
                            </span>
                        </div>
                        <p className="mt-2 text-gray-600">ID: {task.id}</p>
                    </div>
                    <div className="flex space-x-3">
                        <button
                            onClick={() => navigate(`/tasks/${id}/edit`)}
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            <Edit className="h-4 w-4 mr-2" />
                            Chỉnh sửa
                        </button>
                        <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                            <Download className="h-4 w-4 mr-2" />
                            Xuất dữ liệu
                        </button>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="mb-6 border-b border-gray-200">
                <nav className="flex space-x-8">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`py-4 px-1 border-b-2 text-sm font-medium ${activeTab === 'overview'
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                    >
                        Tổng quan
                    </button>
                    <button
                        onClick={() => setActiveTab('submissions')}
                        className={`py-4 px-1 border-b-2 text-sm font-medium ${activeTab === 'submissions'
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                    >
                        Bài nộp ({task.totalCompletions})
                    </button>
                    <button
                        onClick={() => setActiveTab('analytics')}
                        className={`py-4 px-1 border-b-2 text-sm font-medium ${activeTab === 'analytics'
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                    >
                        Phân tích
                    </button>
                    <button
                        onClick={() => setActiveTab('settings')}
                        className={`py-4 px-1 border-b-2 text-sm font-medium ${activeTab === 'settings'
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                    >
                        Cài đặt
                    </button>
                </nav>
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
                <div className="space-y-6">
                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center">
                                <div className="p-3 rounded-lg bg-green-100">
                                    <CheckCircle className="h-6 w-6 text-green-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Đã hoàn thành</p>
                                    <p className="text-2xl font-semibold text-gray-900">{task.totalCompletions}</p>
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
                                    <p className="text-2xl font-semibold text-gray-900">{task.pendingApproval}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center">
                                <div className="p-3 rounded-lg bg-red-100">
                                    <XCircle className="h-6 w-6 text-red-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Đã từ chối</p>
                                    <p className="text-2xl font-semibold text-gray-900">{task.rejected}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Task Details */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-900">Chi tiết nhiệm vụ</h2>
                        </div>
                        
                        <div className="p-6 space-y-6">
                            {/* Basic Info */}
                            <div>
                                <h3 className="text-md font-medium text-gray-900 mb-3">Thông tin cơ bản</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Tên nhiệm vụ</p>
                                        <p className="text-sm font-medium text-gray-900">{task.name}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Danh mục</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {task.category === 'social' ? 'Mạng xã hội' :
                                             task.category === 'content' ? 'Nội dung' :
                                             task.category === 'survey' ? 'Khảo sát' : 'Khác'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Mô tả</p>
                                        <p className="text-sm font-medium text-gray-900">{task.description}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Time & Limits */}
                            <div>
                                <h3 className="text-md font-medium text-gray-900 mb-3">Thời gian & Giới hạn</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="flex items-center">
                                        <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-500">Bắt đầu</p>
                                            <p className="text-sm font-medium text-gray-900">
                                                {new Date(task.startDate).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-500">Kết thúc</p>
                                            <p className="text-sm font-medium text-gray-900">
                                                {new Date(task.endDate).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <Users className="h-5 w-5 text-gray-400 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-500">Số người tối đa</p>
                                            <p className="text-sm font-medium text-gray-900">
                                                {task.currentParticipants}/{task.maxParticipants}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <Users className="h-5 w-5 text-gray-400 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-500">Giới hạn mỗi user</p>
                                            <p className="text-sm font-medium text-gray-900">{task.userLimit} lần</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Verification Method */}
                            <div>
                                <h3 className="text-md font-medium text-gray-900 mb-3">Cách kiểm tra</h3>
                                <div className="flex items-center space-x-2">
                                    {getVerificationIcon(task.verificationType)}
                                    <div>
                                        <p className="text-sm text-gray-500">Hình thức kiểm tra</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {task.verificationType === 'link' ? 'Người dùng gửi link' :
                                             task.verificationType === 'image' ? 'Người dùng upload ảnh/video' :
                                             task.verificationType === 'text' ? 'Người dùng nhập nội dung text' :
                                             'Admin kiểm tra qua URL'}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-2">
                                    <p className="text-sm text-gray-500">Hướng dẫn kiểm tra</p>
                                    <p className="text-sm font-medium text-gray-900">{task.verificationInstruction}</p>
                                </div>
                            </div>

                            {/* Rewards */}
                            <div>
                                <h3 className="text-md font-medium text-gray-900 mb-3">Phần thưởng</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="flex items-center">
                                        <Award className="h-5 w-5 text-yellow-500 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-500">Phần thưởng</p>
                                            <p className="text-sm font-medium text-gray-900">
                                                {task.rewardAmount} {task.rewardType === 'points' ? 'điểm' :
                                                task.rewardType === 'money' ? 'VNĐ' : 'tokens'}
                                            </p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Thời điểm cộng thưởng</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {task.rewardTime === 'after_approval' ? 'Sau khi admin duyệt' : 'Ngay sau khi hoàn thành'}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Instructions */}
                            <div>
                                <h3 className="text-md font-medium text-gray-900 mb-3">Hướng dẫn thực hiện</h3>
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <pre className="text-sm text-gray-900 whitespace-pre-line">
                                        {task.instructions}
                                    </pre>
                                </div>
                            </div>

                            {/* Related Links */}
                            {task.relatedLinks && task.relatedLinks.length > 0 && (
                                <div>
                                    <h3 className="text-md font-medium text-gray-900 mb-3">Link liên quan</h3>
                                    <div className="space-y-2">
                                        {task.relatedLinks.map((link, index) => (
                                            <a
                                                key={index}
                                                href={link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center text-sm text-blue-600 hover:text-blue-800"
                                            >
                                                <LinkIcon className="h-4 w-4 mr-2" />
                                                {link}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Metadata */}
                            <div className="pt-4 border-t border-gray-200">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-500">
                                    <div>
                                        <p>Được tạo bởi: {task.createdBy}</p>
                                        <p>Thời gian tạo: {new Date(task.createdAt).toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Submissions Tab */}
            {activeTab === 'submissions' && (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-900">Bài nộp của người dùng</h2>
                            <div className="flex space-x-2">
                                <select className="block px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                                    <option>Tất cả trạng thái</option>
                                    <option>Đang chờ</option>
                                    <option>Đã duyệt</option>
                                    <option>Đã từ chối</option>
                                </select>
                                <input
                                    type="text"
                                    placeholder="Tìm kiếm..."
                                    className="block px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Người dùng
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Thời gian nộp
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Bằng chứng
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Trạng thái
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Thưởng
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Hành động
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {submissions.map((submission) => (
                                    <tr key={submission.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <img
                                                    src={submission.userAvatar}
                                                    alt={submission.userName}
                                                    className="h-8 w-8 rounded-full"
                                                />
                                                <div className="ml-3">
                                                    <div className="text-sm font-medium text-gray-900">{submission.userName}</div>
                                                    <div className="text-sm text-gray-500">{submission.userId}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900">
                                                {new Date(submission.submittedAt).toLocaleString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <a
                                                href={submission.proof}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm text-blue-600 hover:text-blue-800 truncate max-w-xs block"
                                            >
                                                {submission.proof}
                                            </a>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                                                submission.status === 'approved' ? 'bg-green-100 text-green-800' :
                                                submission.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-red-100 text-red-800'
                                            }`}>
                                                {submission.status === 'approved' ? 'Đã duyệt' :
                                                 submission.status === 'pending' ? 'Đang chờ' : 'Đã từ chối'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                                                submission.rewardGiven ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                            }`}>
                                                {submission.rewardGiven ? 'Đã cộng' : 'Chưa cộng'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex space-x-2">
                                                <button className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded">
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                {submission.status === 'pending' && (
                                                    <>
                                                        <button className="p-1 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded">
                                                            <CheckCircle className="h-4 w-4" />
                                                        </button>
                                                        <button className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded">
                                                            <XCircle className="h-4 w-4" />
                                                        </button>
                                                    </>
                                                )}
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
                                Hiển thị <span className="font-medium">1</span> đến <span className="font-medium">3</span> của{' '}
                                <span className="font-medium">234</span> bài nộp
                            </div>
                            <div className="flex space-x-2">
                                <button className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                    Trước
                                </button>
                                <button className="px-3 py-2 border border-blue-500 rounded-md text-sm font-medium text-white bg-blue-600">
                                    1
                                </button>
                                <button className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                    Sau
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Phân tích nhiệm vụ</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="text-md font-medium text-gray-900 mb-3">Tổng quan hoạt động</h3>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-sm text-gray-500">Tỷ lệ hoàn thành</p>
                                    <div className="flex items-center">
                                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-green-500 rounded-full h-2"
                                                style={{ width: `${(task.totalCompletions / task.maxParticipants) * 100}%` }}
                                            ></div>
                                        </div>
                                        <span className="ml-2 text-sm font-medium text-gray-900">
                                            {((task.totalCompletions / task.maxParticipants) * 100).toFixed(1)}%
                                        </span>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Tỷ lệ từ chối</p>
                                    <div className="flex items-center">
                                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-red-500 rounded-full h-2"
                                                style={{ width: `${(task.rejected / (task.totalCompletions + task.pendingApproval + task.rejected)) * 100}%` }}
                                            ></div>
                                        </div>
                                        <span className="ml-2 text-sm font-medium text-gray-900">
                                            {((task.rejected / (task.totalCompletions + task.pendingApproval + task.rejected)) * 100).toFixed(1)}%
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-md font-medium text-gray-900 mb-3">Thống kê theo ngày</h3>
                            <div className="text-center py-8 text-gray-500">
                                Biểu đồ sẽ hiển thị ở đây
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
                <div className="bg-white rounded-lg shadow">
                    <div className="p-6 border-b border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900">Cài đặt nhiệm vụ</h2>
                    </div>
                    
                    <div className="p-6 space-y-6">
                        <div>
                            <h3 className="text-md font-medium text-gray-900 mb-3">Trạng thái nhiệm vụ</h3>
                            <div className="flex space-x-4">
                                <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                    Tạm dừng
                                </button>
                                <button className="px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-green-600 hover:bg-green-700">
                                    Tiếp tục
                                </button>
                                <button className="px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-purple-600 hover:bg-purple-700">
                                    Kết thúc sớm
                                </button>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-md font-medium text-gray-900 mb-3">Thay đổi phần thưởng</h3>
                            <div className="max-w-md">
                                <div className="flex items-center space-x-2">
                                    <input
                                        type="number"
                                        defaultValue={task.rewardAmount}
                                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    />
                                    <select className="block px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                                        <option value="points">Điểm</option>
                                        <option value="money">VNĐ</option>
                                        <option value="tokens">Tokens</option>
                                    </select>
                                </div>
                                <button className="mt-3 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                    Cập nhật phần thưởng
                                </button>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-md font-medium text-gray-900 mb-3">Nguy hiểm</h3>
                            <div className="border border-red-300 rounded-lg p-4 bg-red-50">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-red-800">Xóa nhiệm vụ</p>
                                        <p className="text-sm text-red-600 mt-1">
                                            Hành động này không thể hoàn tác. Tất cả dữ liệu liên quan sẽ bị xóa.
                                        </p>
                                    </div>
                                    <button className="px-4 py-2 border border-red-600 text-red-600 rounded-md text-sm font-medium hover:bg-red-50">
                                        Xóa nhiệm vụ
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskDetail;