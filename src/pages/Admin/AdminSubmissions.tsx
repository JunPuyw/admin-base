import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ChevronLeft,
    Eye,
    Calendar,
    User,
    Award,
    CheckCircle,
    XCircle,
    AlertCircle,
    Download,
    Link as LinkIcon,
    Image as ImageIcon,
    FileText,
    ExternalLink,
    MessageSquare,
    ThumbsUp,
    ThumbsDown,
    Copy,
    Check,
    X,
} from 'lucide-react';
import taskApi, { type UserRewardTask } from '../../lib/api/taskApi';

const SubmissionDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [submission, setSubmission] = useState<UserRewardTask | null>(null);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState(false);
    const [rejectionReason, setRejectionReason] = useState('');
    const [showRejectModal, setShowRejectModal] = useState(false);

    useEffect(() => {
        if (id) {
            fetchSubmission();
        }
    }, [id]);

    const fetchSubmission = async () => {
        setLoading(true);
        try {
            const response = await taskApi.getSubmission(parseInt(id!));

            if (response.success && response.data) {
                setSubmission(response.data);
            } else {
                alert('Không tìm thấy bài nộp');
                navigate('/tasks/submissions');
            }
        } catch (error) {
            console.error('Error fetching submission:', error);
            alert('Không thể tải thông tin bài nộp');
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async () => {
        if (!submission?.id) return;

        if (!window.confirm('Bạn có chắc chắn muốn duyệt bài nộp này?')) {
            return;
        }

        try {
            const response = await taskApi.approveSubmission(submission.id);
            if (response.success) {
                alert('Duyệt bài nộp thành công');
                fetchSubmission();
            }
        } catch (error) {
            console.error('Error approving submission:', error);
            alert('Không thể duyệt bài nộp');
        }
    };

    const handleReject = async () => {
        if (!submission?.id || !rejectionReason.trim()) return;

        try {
            const response = await taskApi.rejectSubmission(submission.id, rejectionReason);
            if (response.success) {
                alert('Từ chối bài nộp thành công');
                setShowRejectModal(false);
                setRejectionReason('');
                fetchSubmission();
            }
        } catch (error) {
            console.error('Error rejecting submission:', error);
            alert('Không thể từ chối bài nộp');
        }
    };

    const handleAddNote = async () => {
        if (!submission?.id) return;

        const note = prompt('Nhập ghi chú cho bài nộp:', submission.admin_note || '');
        if (note === null) return;

        try {
            // Sử dụng updateSubmission thay vì updateSubmissionNote
            const response = await taskApi.updateSubmission(
                submission.id,
                {
                    status: submission.status,
                    admin_note: note
                }
            );
            if (response.success) {
                alert('Cập nhật ghi chú thành công');
                fetchSubmission();
            }
        } catch (error) {
            console.error('Error updating note:', error);
            alert('Không thể cập nhật ghi chú');
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'N/A';
        try {
            return new Date(dateString).toLocaleString('vi-VN');
        } catch {
            return 'Invalid date';
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved': return 'bg-green-100 text-green-800';
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            case 'rejected': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'approved': return 'Đã duyệt';
            case 'pending': return 'Đang chờ';
            case 'rejected': return 'Đã từ chối';
            default: return 'Không xác định';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'approved': return <ThumbsUp className="h-4 w-4 mr-1" />;
            case 'pending': return <AlertCircle className="h-4 w-4 mr-1" />;
            case 'rejected': return <ThumbsDown className="h-4 w-4 mr-1" />;
            default: return null;
        }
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
                                <div key={idx} className="border-gray-200 rounded-lg overflow-hidden">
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
                                        <div className="p-3 bg-gray-50 border-b flex justify-between items-center">
                                            <div className="flex items-center">
                                                <ImageIcon className="h-4 w-4 mr-2 text-gray-500" />
                                                <span className="text-sm font-medium text-gray-700">
                                                    Ảnh chụp màn hình {index + 1}
                                                </span>
                                            </div>
                                            <button
                                                onClick={() => copyToClipboard(screenshot)}
                                                className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                                            >
                                                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                                                <span className="ml-1">Copy URL</span>
                                            </button>
                                        </div>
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
                            <div className="border border-gray-200 rounded-lg overflow-hidden">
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

    if (!submission) {
        return (
            <div className="p-6">
                <div className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                        <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                    </div>
                    <p className="text-gray-500">Không tìm thấy bài nộp</p>
                    <button
                        onClick={() => navigate('/tasks/submissions')}
                        className="mt-4 text-blue-600 hover:text-blue-800"
                    >
                        Quay lại danh sách bài nộp
                    </button>
                </div>
            </div>
        );
    }

    // Tính số lượng mục trong proof_data
    const proofItemsCount = submission.proof_data
        ? (typeof submission.proof_data === 'object'
            ? Object.keys(submission.proof_data).length
            : (Array.isArray(submission.proof_data) ? submission.proof_data.length : 1))
        : 0;

    return (
        <div className="p-6 max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <button
                            onClick={() => navigate(-1)}
                            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4"
                        >
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            Quay lại
                        </button>
                        <div className="flex items-center space-x-4">
                            <h1 className="text-2xl font-bold text-gray-900">
                                Bài nộp #{submission.id}
                            </h1>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(submission.status)}`}>
                                {getStatusIcon(submission.status)}
                                {getStatusText(submission.status)}
                            </span>
                        </div>
                        <p className="mt-2 text-gray-600">
                            Nhiệm vụ: {submission.reward_task?.name || 'Unknown Task'}
                        </p>
                    </div>
                    <div className="flex space-x-3">
                        {submission.status === 'pending' && (
                            <>
                                <button
                                    onClick={handleApprove}
                                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
                                >
                                    <CheckCircle className="h-4 w-4 mr-2" />
                                    Duyệt
                                </button>
                                <button
                                    onClick={() => setShowRejectModal(true)}
                                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
                                >
                                    <XCircle className="h-4 w-4 mr-2" />
                                    Từ chối
                                </button>
                            </>
                        )}
                        <button
                            onClick={() => {
                                const dataStr = JSON.stringify(submission, null, 2);
                                const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
                                const exportFileDefaultName = `submission-${submission.id}.json`;
                                const linkElement = document.createElement('a');
                                linkElement.setAttribute('href', dataUri);
                                linkElement.setAttribute('download', exportFileDefaultName);
                                linkElement.click();
                            }}
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            <Download className="h-4 w-4 mr-2" />
                            Xuất dữ liệu
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - User Info */}
                <div className="lg:col-span-1 space-y-6">
                    {/* User Card */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-900">Thông tin người dùng</h2>
                        </div>
                        <div className="p-6">
                            <div className="flex items-center mb-4">
                                {submission.user?.avatar ? (
                                    <img
                                        src={submission.user.avatar}
                                        alt={submission.user.name}
                                        className="h-16 w-16 rounded-full"
                                    />
                                ) : (
                                    <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
                                        <User className="h-8 w-8 text-blue-600" />
                                    </div>
                                )}
                                <div className="ml-4">
                                    <h3 className="text-lg font-medium text-gray-900">
                                        {submission.user?.name || `User ${submission.user_id}`}
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        {submission.user?.email || 'Không có email'}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        ID: {submission.user?.code || submission.user_id}
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div>
                                    <p className="text-sm text-gray-500">Số điện thoại</p>
                                    <p className="text-sm font-medium text-gray-900">
                                        {submission.user?.phone || 'Chưa cập nhật'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Ngày tham gia</p>
                                    <p className="text-sm font-medium text-gray-900">
                                        {submission.user?.created_at ? formatDate(submission.user.created_at) : 'N/A'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Địa chỉ</p>
                                    <p className="text-sm font-medium text-gray-900">
                                        {submission.user?.address || 'Chưa cập nhật'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Task Info */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-900">Thông tin nhiệm vụ</h2>
                        </div>
                        <div className="p-6 space-y-3">
                            <div>
                                <p className="text-sm text-gray-500">Tên nhiệm vụ</p>
                                <p className="text-sm font-medium text-gray-900">
                                    {submission.reward_task?.name || 'Unknown'}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Mã nhiệm vụ</p>
                                <p className="text-sm font-medium text-gray-900">
                                    {submission.reward_task?.code || 'N/A'}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Phần thưởng</p>
                                <div className="flex items-center">
                                    <Award className="h-4 w-4 text-yellow-500 mr-1" />
                                    <p className="text-sm font-medium text-gray-900">
                                        {submission.reward_task?.reward_amount?.toLocaleString() || '0'} điểm
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => navigate(`/tasks/${submission.reward_task_id}`)}
                                className="w-full mt-4 inline-flex justify-center items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                            >
                                <Eye className="h-4 w-4 mr-2" />
                                Xem chi tiết nhiệm vụ
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Column - Submission Details */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Submission Timeline */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-900">Lịch sử bài nộp</h2>
                        </div>
                        <div className="p-6">
                            <div className="space-y-4">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                                            <Calendar className="h-4 w-4 text-blue-600" />
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h4 className="text-sm font-medium text-gray-900">Tạo bài nộp</h4>
                                        <p className="text-sm text-gray-500">
                                            {formatDate(submission.created_at)}
                                        </p>
                                    </div>
                                </div>

                                {submission.approved_at && (
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0">
                                            <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                                                <CheckCircle className="h-4 w-4 text-green-600" />
                                            </div>
                                        </div>
                                        <div className="ml-4">
                                            <h4 className="text-sm font-medium text-gray-900">Được duyệt</h4>
                                            <p className="text-sm text-gray-500">
                                                {formatDate(submission.approved_at)}
                                            </p>
                                            {submission.approver && (
                                                <p className="text-xs text-gray-500">
                                                    Bởi: {submission.approver.name || `Admin ${submission.approved_by}`}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {submission.rejected_at && (
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0">
                                            <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center">
                                                <XCircle className="h-4 w-4 text-red-600" />
                                            </div>
                                        </div>
                                        <div className="ml-4">
                                            <h4 className="text-sm font-medium text-gray-900">Bị từ chối</h4>
                                            <p className="text-sm text-gray-500">
                                                {formatDate(submission.rejected_at)}
                                            </p>
                                            {submission.admin_note && (
                                                <p className="text-xs text-gray-500">
                                                    Lý do: {submission.admin_note}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {submission.updated_at !== submission.created_at && (
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0">
                                            <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                                                <Calendar className="h-4 w-4 text-gray-600" />
                                            </div>
                                        </div>
                                        <div className="ml-4">
                                            <h4 className="text-sm font-medium text-gray-900">Cập nhật cuối</h4>
                                            <p className="text-sm text-gray-500">
                                                {formatDate(submission.updated_at)}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Proof Data */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-gray-900">Bằng chứng nộp</h2>

                            </div>
                        </div>
                        <div className="p-6">
                            {renderProofData(submission.proof_data)}
                        </div>
                    </div>

                    {/* Admin Notes */}
                    <div className="bg-white rounded-lg shadow">
                        <div className="p-6 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-gray-900">Ghi chú quản trị</h2>
                                <button
                                    onClick={handleAddNote}
                                    className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
                                >
                                    <MessageSquare className="h-4 w-4 mr-1" />
                                    {submission.admin_note ? 'Chỉnh sửa' : 'Thêm ghi chú'}
                                </button>
                            </div>
                        </div>
                        <div className="p-6">
                            {submission.admin_note ? (
                                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                    <div className="flex">
                                        <div className="flex-shrink-0">
                                            <AlertCircle className="h-5 w-5 text-yellow-400" />
                                        </div>
                                        <div className="ml-3">
                                            <p className="text-sm text-yellow-700 whitespace-pre-line">
                                                {submission.admin_note}
                                            </p>
                                            {submission.approved_by && (
                                                <p className="mt-1 text-xs text-yellow-600">
                                                    — {submission.approver?.name || `Admin ${submission.approved_by}`}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-8 text-gray-500">
                                    <MessageSquare className="h-8 w-8 mx-auto mb-2" />
                                    <p>Chưa có ghi chú nào</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Reject Modal */}
            {showRejectModal && (
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
                        <div className="p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Từ chối bài nộp</h3>
                            <p className="text-sm text-gray-500 mb-4">
                                Vui lòng nhập lý do từ chối bài nộp này. Người dùng sẽ nhận được thông báo này.
                            </p>
                            <textarea
                                value={rejectionReason}
                                onChange={(e) => setRejectionReason(e.target.value)}
                                className="w-full h-32 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="Nhập lý do từ chối..."
                                autoFocus
                            />
                            <div className="mt-6 flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowRejectModal(false);
                                        setRejectionReason('');
                                    }}
                                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="button"
                                    onClick={handleReject}
                                    disabled={!rejectionReason.trim()}
                                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Xác nhận từ chối
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SubmissionDetail;