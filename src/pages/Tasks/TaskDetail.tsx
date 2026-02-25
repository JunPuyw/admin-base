import React, { useState, useEffect } from 'react';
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
    Image as ImageIcon,
    ExternalLink,
    Check,
    Copy,
} from 'lucide-react';
import taskApi, { type RewardTask, type UserRewardTask, type PaginatedResponse } from '../../lib/api/taskApi';

const TaskDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview');
    const [task, setTask] = useState<RewardTask | null>(null);
    const [submissions, setSubmissions] = useState<UserRewardTask[]>([]);
    const [copied, setCopied] = useState(false);

    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
    });
    const [loading, setLoading] = useState(true);
    const [submissionsLoading, setSubmissionsLoading] = useState(false);

    useEffect(() => {
        if (id) {
            fetchTask();
        }
    }, [id]);

    useEffect(() => {
        if (id && activeTab === 'submissions') {
            fetchSubmissions();
        }
    }, [id, activeTab]);

    const fetchTask = async () => {
        setLoading(true);
        try {
            const response = await taskApi.getTask(parseInt(id!));
            setTask(response.data);
        } catch (error) {
            console.error('Error fetching task:', error);
            alert('Không thể tải thông tin nhiệm vụ');
        } finally {
            setLoading(false);
        }
    };

    const fetchSubmissions = async (page = 1) => {
        setSubmissionsLoading(true);
        try {
            if (id) {
                const response = await taskApi.getSubmissions({
                    reward_task_id: parseInt(id),
                    page: page,
                    limit: 50
                });
                // response là object { success, data, meta }
                setSubmissions(response.data);          // mảng submissions
                setPagination({
                    current_page: response.meta.current_page,
                    last_page: response.meta.last_page,
                    total: response.meta.total,
                });
            }
        } catch (error) {
            console.error('Error fetching submissions:', error);
        } finally {
            setSubmissionsLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!task?.id) return;

        if (!window.confirm('Bạn có chắc chắn muốn xóa nhiệm vụ này?')) {
            return;
        }

        try {
            const response = await taskApi.deleteTask(task.id);
            if (response.success) {
                alert('Xóa nhiệm vụ thành công');
                navigate('/tasks');
            }
        } catch (error) {
            console.error('Error deleting task:', error);
            alert('Không thể xóa nhiệm vụ');
        }
    };

    const handleApproveSubmission = async (submissionId: number) => {
        try {
            const response = await taskApi.approveSubmission(submissionId);
            if (response.success) {
                alert('Duyệt bài nộp thành công');
                fetchSubmissions(pagination.current_page);
            }
        } catch (error) {
            console.error('Error approving submission:', error);
            alert('Không thể duyệt bài nộp');
        }
    };

    const handleRejectSubmission = async (submissionId: number) => {
        const reason = prompt('Nhập lý do từ chối:');
        if (!reason) return;

        try {
            const response = await taskApi.rejectSubmission(submissionId, reason);
            if (response.success) {
                alert('Từ chối bài nộp thành công');
                fetchSubmissions(pagination.current_page);
            }
        } catch (error) {
            console.error('Error rejecting submission:', error);
            alert('Không thể từ chối bài nộp');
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

    const getStatusText = (status: string) => {
        switch (status) {
            case 'active': return 'Đang chạy';
            case 'inactive': return 'Tạm dừng';
            case 'draft': return 'Nháp';
            default: return 'Không xác định';
        }
    };

    const getVerificationIcon = (type: string) => {
        switch (type) {
            case 'screenshot': return <Upload className="h-4 w-4" />;
            case 'link_click': return <LinkIcon className="h-4 w-4" />;
            case 'manual': return <FileText className="h-4 w-4" />;
            case 'automatic': return <AlertCircle className="h-4 w-4" />;
            default: return null;
        }
    };

    const getVerificationText = (type: string) => {
        switch (type) {
            case 'screenshot': return 'Upload ảnh/video';
            case 'link_click': return 'Gửi link';
            case 'manual': return 'Nhập nội dung text';
            case 'automatic': return 'Tự động xác thực';
            default: return 'Không xác định';
        }
    };

    const getRewardTypeText = (type: string) => {
        switch (type) {
            case 'points': return 'Điểm';
            case 'cash': return 'Tiền';
            case 'both': return 'Điểm và Tiền';
            default: return 'Không xác định';
        }
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'Không giới hạn';
        try {
            return new Date(dateString).toLocaleString('vi-VN');
        } catch {
            return 'Không hợp lệ';
        }
    };

    const getSubmissionStatusColor = (status: string) => {
        switch (status) {
            case 'approved': return 'bg-green-100 text-green-800';
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            case 'rejected': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getSubmissionStatusText = (status: string) => {
        switch (status) {
            case 'approved': return 'Đã duyệt';
            case 'pending': return 'Đang chờ';
            case 'rejected': return 'Đã từ chối';
            default: return 'Không xác định';
        }
    };

    // Thêm hàm render bằng chứng
    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    const renderProofData = (proofData: any) => {
        if (!proofData) {
            return (
                <div className="text-center py-4 text-gray-500">
                    <FileText className="h-8 w-8 mx-auto mb-2" />
                    Không có bằng chứng
                </div>
            );
        }

        // Xử lý đặc biệt cho object
        if (typeof proofData === 'object' && !Array.isArray(proofData)) {
            const entries = Object.entries(proofData);

            // Xử lý screenshots có thể là array với giá trị null
            if (proofData.screenshots) {
                const validScreenshots = Array.isArray(proofData.screenshots)
                    ? proofData.screenshots.filter((s: any) => s !== null && s !== undefined && s !== '')
                    : proofData.screenshots;

                if ((Array.isArray(validScreenshots) && validScreenshots.length === 0) || !validScreenshots) {
                    // Nếu không có ảnh hợp lệ, hiển thị các field khác
                    return (
                        <div className="space-y-4">
                            {entries.filter(([key]) => key !== 'screenshots').map(([key, value], idx) => (
                                <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden">
                                    <div className="p-3 bg-gray-50 border-b">
                                        <span className="text-sm font-medium text-gray-700 capitalize">
                                            {key.replace(/_/g, ' ')}
                                        </span>
                                    </div>
                                    <div className="p-4">
                                        {typeof value === 'string' &&
                                            (value.startsWith('http://') || value.startsWith('https://')) ? (
                                            <a
                                                href={value}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm text-blue-600 hover:text-blue-800 break-all flex items-center"
                                            >
                                                <ExternalLink className="h-3 w-3 mr-1 flex-shrink-0" />
                                                {value}
                                            </a>
                                        ) : (
                                            <p className="text-sm text-gray-900 break-all">
                                                {String(value)}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    );
                }

                // Xử lý screenshots
                return (
                    <div className="space-y-4">
                        {/* Xử lý screenshots */}
                        {Array.isArray(validScreenshots) ? (
                            // Nếu screenshots là array
                            validScreenshots.map((screenshot: string, index: number) => (
                                screenshot && (
                                    <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">

                                        <div className="p-4">
                                            <div className="relative group">
                                                <a
                                                    href={screenshot}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="block"
                                                >
                                                    <img
                                                        src={screenshot}
                                                        alt={`Screenshot ${index + 1}`}
                                                        className="max-h-96 w-auto mx-auto rounded-lg border shadow-sm hover:shadow-md transition-shadow"
                                                        onError={(e) => {
                                                            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x200?text=Không+thể+tải+ảnh';
                                                        }}
                                                    />

                                                </a>
                                            </div>
                                            <div className="mt-3">
                                                <a
                                                    href={screenshot}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs text-blue-600 hover:text-blue-800 break-all flex items-center"
                                                >
                                                    <ExternalLink className="h-3 w-3 mr-1 flex-shrink-0" />
                                                    <span className="truncate">{screenshot}</span>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                )
                            ))
                        ) : (
                            // Nếu screenshots là string
                            <div className=" rounded-lg overflow-hidden">
                                <div className="p-3 bg-gray-50 border-b flex justify-between items-center">
                                    <div className="flex items-center">
                                        <ImageIcon className="h-4 w-4 mr-2 text-gray-500" />
                                        <span className="text-sm font-medium text-gray-700">Ảnh chụp màn hình</span>
                                    </div>
                                    <button
                                        onClick={() => copyToClipboard(validScreenshots)}
                                        className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                                    >
                                        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                                        <span className="ml-1">Copy URL</span>
                                    </button>
                                </div>
                                <div className="p-4">
                                    <div className="relative group">
                                        <a
                                            href={validScreenshots}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block"
                                        >
                                            <img
                                                src={validScreenshots}
                                                alt="Screenshot"
                                                className="max-h-96 w-auto mx-auto rounded-lg border shadow-sm hover:shadow-md transition-shadow"
                                                onError={(e) => {
                                                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x200?text=Không+thể+tải+ảnh';
                                                }}
                                            />
                                        </a>
                                    </div>
                                    <div className="mt-3">
                                        <a
                                            href={validScreenshots}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs text-blue-600 hover:text-blue-800 break-all flex items-center"
                                        >
                                            <ExternalLink className="h-3 w-3 mr-1 flex-shrink-0" />
                                            <span className="truncate">{validScreenshots}</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Hiển thị các field khác */}
                        {entries.filter(([key]) => key !== 'screenshots').map(([key, value], idx) => (
                            <div key={idx} className="flex rounded-lg overflow-hidden">
                                <div className="p-3 ">
                                    <span className="text-sm font-medium text-gray-700 capitalize">
                                        {key.replace(/_/g, ' ')}
                                    </span>
                                </div>
                                <div className="p-4">
                                    {typeof value === 'string' &&
                                        (value.startsWith('http://') || value.startsWith('https://')) ? (
                                        <a
                                            href={value}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-blue-600 hover:text-blue-800 break-all flex items-center"
                                        >
                                            <ExternalLink className="h-3 w-3 mr-1 flex-shrink-0" />
                                            {value}
                                        </a>
                                    ) : (
                                        <p className="text-sm text-gray-900 break-all">
                                            {String(value)}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                );
            }

            // Xử lý click_url
            if (proofData.click_url) {
                return (
                    <div className="space-y-4">
                        <div className="border border-gray-200 rounded-lg overflow-hidden">
                            <div className="p-3 bg-gray-50 border-b flex justify-between items-center">
                                <div className="flex items-center">
                                    <LinkIcon className="h-4 w-4 mr-2 text-gray-500" />
                                    <span className="text-sm font-medium text-gray-700">Click URL</span>
                                </div>
                                <button
                                    onClick={() => copyToClipboard(proofData.click_url)}
                                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                                >
                                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                                    <span className="ml-1">Copy URL</span>
                                </button>
                            </div>
                            <div className="p-4">
                                <a
                                    href={proofData.click_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-blue-600 hover:text-blue-800 break-all flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                    <ExternalLink className="h-4 w-4 mr-2 flex-shrink-0" />
                                    <span className="truncate">{proofData.click_url}</span>
                                </a>
                                <div className="mt-2 text-xs text-gray-500">
                                    Nhấn vào link để mở trong tab mới
                                </div>
                            </div>
                        </div>

                        {/* Hiển thị các field khác */}
                        {entries.filter(([key]) => key !== 'click_url').map(([key, value], idx) => (
                            <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden">
                                <div className="p-3 bg-gray-50 border-b">
                                    <span className="text-sm font-medium text-gray-700 capitalize">
                                        {key.replace(/_/g, ' ')}
                                    </span>
                                </div>
                                <div className="p-4">
                                    {typeof value === 'string' &&
                                        (value.startsWith('http://') || value.startsWith('https://')) ? (
                                        <a
                                            href={value}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-blue-600 hover:text-blue-800 break-all flex items-center"
                                        >
                                            <ExternalLink className="h-3 w-3 mr-1 flex-shrink-0" />
                                            {value}
                                        </a>
                                    ) : (
                                        <p className="text-sm text-gray-900 break-all">
                                            {String(value)}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                );
            }

            // Hiển thị tất cả các field dưới dạng key-value
            return (
                <div className="space-y-4">
                    {entries.map(([key, value], idx) => (
                        <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden">
                            <div className="p-3 bg-gray-50 border-b">
                                <span className="text-sm font-medium text-gray-700 capitalize">
                                    {key.replace(/_/g, ' ')}
                                </span>
                            </div>
                            <div className="p-4">
                                {typeof value === 'string' &&
                                    (value.startsWith('http://') || value.startsWith('https://')) ? (
                                    <a
                                        href={value}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-blue-600 hover:text-blue-800 break-all flex items-center"
                                    >
                                        <ExternalLink className="h-3 w-3 mr-1 flex-shrink-0" />
                                        {value}
                                    </a>
                                ) : (
                                    <p className="text-sm text-gray-900 break-all">
                                        {String(value)}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            );
        }

        // Xử lý nếu proofData là array
        if (Array.isArray(proofData)) {
            if (proofData.length === 0) {
                return (
                    <div className="text-center py-4 text-gray-500">
                        <FileText className="h-8 w-8 mx-auto mb-2" />
                        Không có bằng chứng
                    </div>
                );
            }

            return (
                <div className="space-y-4">
                    {proofData.map((proof, index) => {
                        if (!proof) return null;

                        // Xử lý tương tự như trên cho từng item
                        return (
                            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                                <div className="p-3 bg-gray-50 border-b">
                                    <span className="text-sm font-medium text-gray-700">Bằng chứng {index + 1}</span>
                                </div>
                                <div className="p-4">
                                    <p className="text-sm text-gray-900 break-all p-3 bg-gray-50 rounded-lg">
                                        {String(proof)}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            );
        }

        // Xử lý nếu proofData là string
        if (typeof proofData === 'string') {
            return (
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="p-3 bg-gray-50 border-b">
                        <span className="text-sm font-medium text-gray-700">Bằng chứng</span>
                    </div>
                    <div className="p-4">
                        <p className="text-sm text-gray-900 break-all p-3 bg-gray-50 rounded-lg">
                            {proofData}
                        </p>
                    </div>
                </div>
            );
        }

        return (
            <div className="text-center py-4 text-gray-500">
                <FileText className="h-8 w-8 mx-auto mb-2" />
                Không có bằng chứng
            </div>
        );
    };

    if (loading) {
        return (
            <div className="p-6">
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            </div>
        );
    }

    if (!task) {
        return (
            <div className="p-6">
                <div className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                        <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                    </div>
                    <p className="text-gray-500">Không tìm thấy nhiệm vụ</p>
                    <button
                        onClick={() => navigate('/tasks')}
                        className="mt-4 text-blue-600 hover:text-blue-800"
                    >
                        Quay lại danh sách
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            {/* Header - GIỮ NGUYÊN */}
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
                        <p className="mt-2 text-gray-600">Mã: {task.code}</p>
                    </div>
                    <div className="flex space-x-3">
                        <button
                            onClick={() => navigate(`/tasks/${id}/edit`)}
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            <Edit className="h-4 w-4 mr-2" />
                            Chỉnh sửa
                        </button>
                        <button
                            onClick={() => {
                                const dataStr = JSON.stringify(task, null, 2);
                                const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
                                const exportFileDefaultName = `${task.code}.json`;
                                const linkElement = document.createElement('a');
                                linkElement.setAttribute('href', dataUri);
                                linkElement.setAttribute('download', exportFileDefaultName);
                                linkElement.click();
                            }}
                            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                        >
                            <Download className="h-4 w-4 mr-2" />
                            Xuất dữ liệu
                        </button>
                    </div>
                </div>
            </div>

            {/* Tabs - GIỮ NGUYÊN */}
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
                        Bài nộp
                    </button>
                </nav>
            </div>

            {/* Overview Tab - GIỮ NGUYÊN HOÀN TOÀN */}
            {activeTab === 'overview' && (
                <div className="space-y-6">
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
                                            {task.category}
                                        </p>
                                    </div>
                                    <div className="col-span-2">
                                        <p className="text-sm text-gray-500">Mô tả</p>
                                        <p className="text-sm font-medium text-gray-900">{task.description || 'Không có mô tả'}</p>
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
                                                {formatDate(task.start_at)}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-500">Kết thúc</p>
                                            <p className="text-sm font-medium text-gray-900">
                                                {formatDate(task.end_at)}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <Users className="h-5 w-5 text-gray-400 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-500">Số người tối đa</p>
                                            <p className="text-sm font-medium text-gray-900">
                                                {task.max_participants || 'Không giới hạn'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <Users className="h-5 w-5 text-gray-400 mr-2" />
                                        <div>
                                            <p className="text-sm text-gray-500">Giới hạn mỗi user</p>
                                            <p className="text-sm font-medium text-gray-900">{task.user_limit || 1} lần</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Verification Method */}
                            <div>
                                <h3 className="text-md font-medium text-gray-900 mb-3">Cách kiểm tra</h3>
                                <div className="flex items-center space-x-2">
                                    {getVerificationIcon(task.verification_type)}
                                    <div>
                                        <p className="text-sm text-gray-500">Hình thức kiểm tra</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {getVerificationText(task.verification_type)}
                                        </p>
                                    </div>
                                </div>
                                {task.verification_url && (
                                    <div className="mt-2">
                                        <p className="text-sm text-gray-500">URL kiểm tra</p>
                                        <a
                                            href={task.verification_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm font-medium text-blue-600 hover:text-blue-800 break-all"
                                        >
                                            {task.verification_url}
                                        </a>
                                    </div>
                                )}
                                {task.verification_instruction && (
                                    <div className="mt-2">
                                        <p className="text-sm text-gray-500">Hướng dẫn kiểm tra</p>
                                        <p className="text-sm font-medium text-gray-900">{task.verification_instruction}</p>
                                    </div>
                                )}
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
                                                {task.reward_amount.toLocaleString()} {getRewardTypeText(task.reward_type)}
                                            </p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Thời điểm cộng thưởng</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {task.reward_time === 'review' ? 'Sau khi admin duyệt' :
                                                task.reward_time === 'instant' ? 'Ngay sau khi hoàn thành' :
                                                    task.reward_time === 'daily' ? 'Cộng hàng ngày' : 'Cộng hàng tuần'}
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
                            {task.related_links && task.related_links.length > 0 && (
                                <div>
                                    <h3 className="text-md font-medium text-gray-900 mb-3">Link liên quan</h3>
                                    <div className="space-y-2">
                                        {task.related_links.map((link, index) => (
                                            <a
                                                key={index}
                                                href={link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center text-sm text-blue-600 hover:text-blue-800 break-all"
                                            >
                                                <LinkIcon className="h-4 w-4 mr-2 flex-shrink-0" />
                                                <span>{link}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Metadata */}
                            <div className="pt-4 border-t border-gray-200">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-500">
                                    <div>
                                        {task.created_at && (
                                            <>
                                                <p>Thời gian tạo: {formatDate(task.created_at)}</p>
                                                <p>Thời gian cập nhật: {formatDate(task.updated_at)}</p>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Danger Zone */}
                            <div className="pt-6 border-t border-red-200">
                                <h3 className="text-md font-medium text-red-900 mb-3">Vùng nguy hiểm</h3>
                                <div className="border border-red-300 rounded-lg p-4 bg-red-50">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-red-800">Xóa nhiệm vụ</p>
                                            <p className="text-sm text-red-600 mt-1">
                                                Hành động này không thể hoàn tác. Tất cả dữ liệu liên quan sẽ bị xóa.
                                            </p>
                                        </div>
                                        <button
                                            onClick={handleDelete}
                                            className="px-4 py-2 border border-red-600 text-red-600 rounded-md text-sm font-medium hover:bg-red-50"
                                        >
                                            Xóa nhiệm vụ
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Submissions Tab - CHỈ SỬA PHẦN NÀY */}
            {activeTab === 'submissions' && (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-900">
                                Bài nộp của người dùng ({pagination.total} bài)
                            </h2>
                            <div className="flex items-center space-x-3">
                                {pagination.last_page > 1 && (
                                    <div className="flex items-center space-x-2">
                                        <button
                                            onClick={() => fetchSubmissions(pagination.current_page - 1)}
                                            disabled={pagination.current_page === 1}
                                            className="px-3 py-1 text-sm border rounded disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Trước
                                        </button>
                                        <span className="text-sm text-gray-600">
                                            Trang {pagination.current_page} / {pagination.last_page}
                                        </span>
                                        <button
                                            onClick={() => fetchSubmissions(pagination.current_page + 1)}
                                            disabled={pagination.current_page === pagination.last_page}
                                            className="px-3 py-1 text-sm border rounded disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Sau
                                        </button>
                                    </div>
                                )}
                                <button
                                    onClick={() => fetchSubmissions(pagination.current_page)}
                                    className="text-sm text-blue-600 hover:text-blue-800"
                                >
                                    Làm mới
                                </button>
                            </div>
                        </div>
                    </div>

                    {submissionsLoading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            {submissions.length > 0 ? (
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Người dùng
                                            </th>
                                            <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Thời gian nộp
                                            </th>
                                            <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Trạng thái
                                            </th>
                                            <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Bằng chứng
                                            </th>
                                            <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Hành động
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {submissions.map((submission) => (
                                            <tr key={submission.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center">
                                                        {submission.user?.avatar ? (
                                                            <img
                                                                src={submission.user.avatar}
                                                                alt={submission.user.name}
                                                                className="h-8 w-8 rounded-full"
                                                            />
                                                        ) : (
                                                            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                                                                <span className="text-xs font-medium text-gray-600">
                                                                    {submission.user?.name?.charAt(0) || 'U'}
                                                                </span>
                                                            </div>
                                                        )}
                                                        <div className="ml-3">
                                                            <div className="text-sm font-medium text-gray-900">
                                                                {submission.user?.name || `User ${submission.user_id}`}
                                                            </div>
                                                            <div className="text-sm text-gray-500">
                                                                {submission.user?.email || 'Không có email'}
                                                            </div>

                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="text-sm text-gray-900">
                                                        {formatDate(submission.created_at)}
                                                    </div>
                                                    {submission.approved_at && (
                                                        <div className="text-xs text-gray-500">
                                                            Duyệt: {formatDate(submission.approved_at)}
                                                        </div>
                                                    )}

                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getSubmissionStatusColor(submission.status)}`}>
                                                        {getSubmissionStatusText(submission.status)}
                                                    </span>
                                                    {submission.admin_note && (
                                                        <div className="text-xs text-gray-500 mt-1 max-w-xs">
                                                            <span className="font-medium">Ghi chú:</span> {submission.admin_note}
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 max-w-xs">
                                                    <div className="max-h-32 overflow-y-auto">
                                                        {renderProofData(submission.proof_data || [])}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex space-x-2">
                                                        <button
                                                            onClick={() => navigate(`/admin/submissions/${submission.id}`)}
                                                            className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded"
                                                            title="Xem chi tiết"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                        </button>
                                                        {submission.status === 'pending' && (
                                                            <>
                                                                <button
                                                                    onClick={() => handleApproveSubmission(submission.id)}
                                                                    className="p-1 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded"
                                                                    title="Duyệt bài nộp"
                                                                >
                                                                    <CheckCircle className="h-4 w-4" />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleRejectSubmission(submission.id)}
                                                                    className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                                                                    title="Từ chối bài nộp"
                                                                >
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
                            ) : (
                                <div className="text-center py-12">
                                    <div className="text-gray-400 mb-4">
                                        <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                    </div>
                                    <p className="text-gray-500">Chưa có bài nộp nào</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default TaskDetail;