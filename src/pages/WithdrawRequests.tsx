"use client";
import React, { useState, useEffect } from 'react';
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
    Eye,
    X,
    Banknote,
    Phone,
    CreditCard,
    FileText,
    Image as ImageIcon,
} from 'lucide-react';
import withdrawalApi, { type WithdrawRequest } from '../lib/api/withdrawal';

const WithdrawRequests: React.FC = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [requests, setRequests] = useState<WithdrawRequest[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);

    // State cho modal chi tiết
    const [selectedRequest, setSelectedRequest] = useState<WithdrawRequest | null>(null);
    const [detailLoading, setDetailLoading] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);

    // Fetch danh sách yêu cầu (chỉ gọi khi mount hoặc nhấn Refresh)
    const fetchRequests = async () => {
        setLoading(true);
        try {
            // Không gửi filter status hay search lên API, lấy tất cả
            const response = await withdrawalApi.getWithdrawals();
            setRequests(response.data);
        } catch (error) {
            console.error('Lỗi tải dữ liệu:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    // Lọc dữ liệu theo tab active và searchTerm (client-side)
    const filteredRequests = requests.filter(request => {
        // Lọc theo tab
        if (activeTab !== 'all') {
            if (activeTab === 'failed') {
                if (request.status !== 'failed' && request.status !== 'cancelled') return false;
            } else if (request.status !== activeTab) {
                return false;
            }
        }

        // Lọc theo searchTerm
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            return (
                request.id.toString().includes(term) ||
                request.user.name.toLowerCase().includes(term) ||
                request.user.email.toLowerCase().includes(term) ||
                (request.account_holder && request.account_holder.toLowerCase().includes(term)) ||
                (request.account_number && request.account_number.includes(term))
            );
        }

        return true;
    });

    // Tabs với số lượng dựa trên toàn bộ dữ liệu (không filter search)
    const tabs = [
        { id: 'all', label: 'Tất cả', count: requests.length },
        { id: 'pending', label: 'Chờ duyệt', count: requests.filter(r => r.status === 'pending').length },
        { id: 'completed', label: 'Hoàn tất', count: requests.filter(r => r.status === 'completed').length },
        { id: 'failed', label: 'Thất bại', count: requests.filter(r => r.status === 'failed' || r.status === 'cancelled').length },
    ];

    // Thống kê dựa trên toàn bộ dữ liệu
    const stats = {
        totalAmount: requests.reduce((sum, r) => sum + Number(r.amount), 0),
        pendingCount: requests.filter(r => r.status === 'pending').length,
        completedCount: requests.filter(r => r.status === 'completed').length,
        failedCount: requests.filter(r => r.status === 'failed' || r.status === 'cancelled').length,
    };

    // Helper hiển thị trạng thái (chữ thường)
    const getStatusBadge = (status: string) => {
        const baseClass = 'px-2 py-1 text-xs font-medium rounded-full flex items-center gap-1';
        switch (status) {
            case 'completed':
                return <span className={`${baseClass} bg-green-100 text-green-800`}><CheckCircle size={12} /> Hoàn tất</span>;
            case 'failed':
                return <span className={`${baseClass} bg-red-100 text-red-800`}><XCircle size={12} /> Thất bại</span>;
            case 'cancelled':
                return <span className={`${baseClass} bg-gray-100 text-gray-800`}><XCircle size={12} /> Đã hủy</span>;
            case 'pending':
                return <span className={`${baseClass} bg-yellow-100 text-yellow-800`}><Clock size={12} /> Chờ duyệt</span>;
            default:
                return null;
        }
    };

    // Xử lý duyệt
    const handleApprove = async (id: number) => {
        if (!confirm('Xác nhận duyệt yêu cầu rút tiền này?')) return;
        try {
            await withdrawalApi.completeWithdrawal(id);
            alert('Đã duyệt thành công');
            fetchRequests(); // Tải lại dữ liệu
            if (selectedRequest?.id === id) {
                handleViewDetail(id);
            }
        } catch (error) {
            alert('Có lỗi xảy ra khi duyệt');
        }
    };

    // Xử lý từ chối
    const handleReject = async (id: number) => {
        const reason = prompt('Nhập lý do từ chối (không bắt buộc):');
        try {
            await withdrawalApi.rejectWithdrawal(id, reason || '');
            alert('Đã từ chối');
            fetchRequests(); // Tải lại dữ liệu
            if (selectedRequest?.id === id) {
                setShowDetailModal(false);
            }
        } catch (error) {
            alert('Có lỗi xảy ra khi từ chối');
        }
    };

    // Xem chi tiết - mở modal và fetch dữ liệu mới
    const handleViewDetail = async (id: number) => {
        setDetailLoading(true);
        setShowDetailModal(true);
        try {
            const response = await withdrawalApi.getWithdrawal(id);
            setSelectedRequest(response.data || null);
        } catch (error) {
            console.error('Lỗi tải chi tiết:', error);
            alert('Không thể tải thông tin chi tiết');
            setShowDetailModal(false);
        } finally {
            setDetailLoading(false);
        }
    };

    // Đóng modal
    const closeDetailModal = () => {
        setShowDetailModal(false);
        setSelectedRequest(null);
    };

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Quản lý yêu cầu rút tiền</h1>
                <p className="mt-2 text-gray-600">Theo dõi và xử lý các yêu cầu rút tiền của người dùng</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-blue-100">
                            <DollarSign className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Tổng tiền rút</p>
                            <p className="text-2xl font-semibold text-gray-900">
                                {stats.totalAmount.toLocaleString()}₫
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-yellow-100">
                            <Clock className="h-6 w-6 text-yellow-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Chờ duyệt</p>
                            <p className="text-2xl font-semibold text-gray-900">{stats.pendingCount}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-green-100">
                            <CheckCircle className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Hoàn tất</p>
                            <p className="text-2xl font-semibold text-gray-900">{stats.completedCount}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-red-100">
                            <XCircle className="h-6 w-6 text-red-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Thất bại</p>
                            <p className="text-2xl font-semibold text-gray-900">{stats.failedCount}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow mb-6">
                <div className="border-b border-gray-200">
                    <nav className="flex -mb-px">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`py-4 px-6 text-sm font-medium border-b-2 ${activeTab === tab.id
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                {tab.label}
                                <span
                                    className={`ml-2 px-2 py-1 text-xs rounded-full ${activeTab === tab.id
                                        ? 'bg-blue-100 text-blue-600'
                                        : 'bg-gray-100 text-gray-600'
                                        }`}
                                >
                                    {tab.count}
                                </span>
                            </button>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                placeholder="Tìm kiếm theo ID, tên, email, số tài khoản..."
                            />
                        </div>
                    </div>
                    <div className="flex space-x-2">
                        <button
                            onClick={() => setShowAdvancedFilter(true)}
                            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            <Filter className="h-4 w-4 mr-2" />
                            Lọc nâng cao
                        </button>
                        <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                            <Download className="h-4 w-4 mr-2" />
                            Xuất Excel
                        </button>
                        <button
                            onClick={fetchRequests}
                            className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                        >
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Refresh
                        </button>
                    </div>
                </div>
            </div>

            {/* Advanced Filter Modal (hiện tại chỉ là placeholder, có thể mở rộng sau) */}
            {showAdvancedFilter && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
                        <div className="flex justify-between items-center p-6 border-b">
                            <h3 className="text-lg font-bold">Lọc nâng cao</h3>
                            <button onClick={() => setShowAdvancedFilter(false)}>
                                <X className="h-5 w-5 text-gray-500 hover:text-gray-700" />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <p className="text-gray-500 text-center py-4">
                                Tính năng đang phát triển
                            </p>
                            {/* Có thể thêm các option lọc khác ở đây */}
                        </div>
                        <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
                            <button
                                onClick={() => setShowAdvancedFilter(false)}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Withdrawals Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent"></div>
                        <p className="mt-2 text-gray-500">Đang tải dữ liệu...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        ID / Ngân hàng
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Người dùng
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Số tiền
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Ngày yêu cầu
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
                                {filteredRequests.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                                            Không có yêu cầu nào
                                        </td>
                                    </tr>
                                ) : (
                                    filteredRequests.map((request) => (
                                        <tr key={request.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-gray-900">#{request.id}</div>
                                                <div className="text-sm text-gray-500">{request.bank_name || 'Chưa cập nhật'}</div>
                                                <div className="text-xs text-gray-400">{request.account_holder}</div>
                                                {request.account_number && (
                                                    <div className="text-xs text-gray-400">{request.account_number}</div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                                                        <User className="h-4 w-4 text-blue-600" />
                                                    </div>
                                                    <div className="ml-3">
                                                        <div className="text-sm font-medium text-gray-900">{request.user.name}</div>
                                                        <div className="text-sm text-gray-500">{request.user.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-semibold text-gray-900">
                                                    {Number(request.amount).toLocaleString()}₫
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center text-sm text-gray-500">
                                                    <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                                                    {new Date(request.created_at).toLocaleDateString('vi-VN')}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {getStatusBadge(request.status)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex items-center space-x-3">
                                                    <button
                                                        onClick={() => handleViewDetail(request.id)}
                                                        className="text-blue-600 hover:text-blue-900 inline-flex items-center"
                                                        title="Xem chi tiết"
                                                    >
                                                        <Eye className="h-4 w-4" />
                                                    </button>
                                                    {request.status === 'pending' && (
                                                        <>
                                                            <button
                                                                onClick={() => handleApprove(request.id)}
                                                                className="text-green-600 hover:text-green-900 inline-flex items-center"
                                                            >
                                                                <CheckCircle className="h-4 w-4 mr-1" />
                                                                Duyệt
                                                            </button>
                                                            <button
                                                                onClick={() => handleReject(request.id)}
                                                                className="text-red-600 hover:text-red-900 inline-flex items-center"
                                                            >
                                                                <XCircle className="h-4 w-4 mr-1" />
                                                                Từ chối
                                                            </button>
                                                        </>
                                                    )}
                                                    {request.status === 'completed' && (
                                                        <span className="text-xs text-gray-400">Đã xử lý</span>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal chi tiết yêu cầu */}
            {showDetailModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white">
                            <h3 className="text-lg font-bold">Chi tiết yêu cầu rút tiền #{selectedRequest?.id}</h3>
                            <button onClick={closeDetailModal}>
                                <X className="h-5 w-5 text-gray-500 hover:text-gray-700" />
                            </button>
                        </div>

                        {detailLoading ? (
                            <div className="p-8 text-center">
                                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent"></div>
                                <p className="mt-2 text-gray-500">Đang tải chi tiết...</p>
                            </div>
                        ) : selectedRequest && (
                            <div className="p-6 space-y-6">
                                {/* Thông tin người dùng */}
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                        <User size={18} /> {selectedRequest.user.name}
                                    </h4>
                                    <div className="col-span-2">
                                        <p className="text-sm text-gray-500">Email</p>
                                        <p className="font-medium">{selectedRequest.user.email}</p>
                                    </div>
                                </div>

                                {/* Thông tin giao dịch */}
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                        <DollarSign size={18} /> Thông tin rút tiền
                                    </h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-gray-500">Số tiền</p>
                                            <p className="font-medium text-lg text-blue-600">
                                                {Number(selectedRequest.amount).toLocaleString()}₫
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Trạng thái</p>
                                            <div className="mt-1">{getStatusBadge(selectedRequest.status)}</div>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Ngày tạo</p>
                                            <p className="font-medium">{new Date(selectedRequest.created_at).toLocaleString('vi-VN')}</p>
                                        </div>
                                        {selectedRequest.completed_at && (
                                            <div>
                                                <p className="text-sm text-gray-500">Ngày hoàn tất</p>
                                                <p className="font-medium">{new Date(selectedRequest.completed_at).toLocaleString('vi-VN')}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Thông tin ngân hàng */}
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                        <CreditCard size={18} /> Tài khoản nhận tiền
                                    </h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-gray-500">Chủ tài khoản</p>
                                            <p className="font-medium">{selectedRequest.account_holder}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Ngân hàng</p>
                                            <p className="font-medium">{selectedRequest.bank_name || 'Chưa cập nhật'}</p>
                                        </div>
                                        {selectedRequest.account_number && (
                                            <div>
                                                <p className="text-sm text-gray-500">Số điện thoại</p>
                                                <p className="font-medium flex items-center gap-1">
                                                    <Phone size={14} /> {selectedRequest.account_number}
                                                </p>
                                            </div>
                                        )}
                                        <div className="col-span-2">
                                            <p className="text-sm text-gray-500">Nội dung chuyển tiền</p>
                                            <p className="font-medium font-mono text-sm bg-white p-2 rounded border">
                                                {selectedRequest.transfer_content}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* QR Code */}
                                {selectedRequest.qr_code && (
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <h4 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                            <ImageIcon size={18} /> Mã QR
                                        </h4>
                                        <div className="flex justify-center">
                                            <img
                                                src={selectedRequest.qr_code}
                                                alt="QR Code"
                                                className="max-w-[400px] border rounded-lg"
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Hành động (nếu đang pending) */}
                                {selectedRequest.status === 'pending' && (
                                    <div className="flex justify-end gap-3 pt-4 border-t">
                                        <button
                                            onClick={() => handleReject(selectedRequest.id)}
                                            className="px-4 py-2 border border-red-300 text-red-700 rounded-md hover:bg-red-50 flex items-center gap-2"
                                        >
                                            <XCircle size={16} />
                                            Từ chối
                                        </button>
                                        <button
                                            onClick={() => handleApprove(selectedRequest.id)}
                                            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center gap-2"
                                        >
                                            <CheckCircle size={16} />
                                            Duyệt
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default WithdrawRequests;