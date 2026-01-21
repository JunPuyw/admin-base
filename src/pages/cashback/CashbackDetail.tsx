import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  Clock,
  RefreshCw,
  DollarSign,
  User,
  Calendar,
  ExternalLink,
  Download,
  Printer,
  MessageSquare,
  Paperclip,
  Check,
  X,
  Edit,
  Trash2,
  History,
  AlertCircle,
  FileText,
  CreditCard,
  Percent,
  Clock as ClockIcon,
  Shield,
  Eye,
  Share2,
  Mail,
  Phone,
  Award,
} from 'lucide-react';

const CashbackDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('details');
  const [notes, setNotes] = useState('');

  // Mock data
  const cashbackRequest = {
    id: id || 'CB001',
    user: {
      name: 'Nguyễn Văn A',
      id: 'USR001',
      email: 'nguyenvana@email.com',
      phone: '0912345678',
      tier: 'gold',
    },
    order: {
      id: 'ORD123456',
      amount: '₫3,000,000',
      date: '2023-10-15',
      platform: 'Shopee',
      items: [
        { name: 'iPhone 14 Pro', price: '₫2,500,000', quantity: 1 },
        { name: 'AirPods Pro', price: '₫500,000', quantity: 1 },
      ],
    },
    cashback: {
      amount: '₫150,000',
      rate: 5,
      status: 'approved',
      dateSubmitted: '2023-10-15 14:30',
      dateProcessed: '2023-10-15 16:45',
      estimatedTime: '2 giờ',
      proof: ['receipt.jpg', 'invoice.pdf', 'screenshot.png'],
      paymentMethod: 'Bank Transfer',
      accountInfo: 'Techcombank •••• 6789',
    },
    history: [
      { action: 'Tạo yêu cầu', user: 'System', time: '2023-10-15 14:30' },
      { action: 'Xác minh hóa đơn', user: 'Admin', time: '2023-10-15 15:15' },
      { action: 'Duyệt cashback', user: 'Manager', time: '2023-10-15 16:45' },
    ],
  };

  const tabs = [
    { id: 'details', label: 'Chi tiết', icon: FileText },
    { id: 'proof', label: 'Chứng từ', icon: Paperclip },
    { id: 'history', label: 'Lịch sử', icon: History },
    { id: 'notes', label: 'Ghi chú', icon: MessageSquare },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'processing':
        return <RefreshCw className="h-5 w-5 text-blue-500" />;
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

  const handleApprove = () => {
    if (window.confirm('Duyệt yêu cầu cashback này?')) {
      console.log('Approve cashback:', id);
      alert('Đã duyệt cashback!');
    }
  };

  const handleReject = () => {
    if (window.confirm('Từ chối yêu cầu cashback này?')) {
      console.log('Reject cashback:', id);
      alert('Đã từ chối cashback!');
    }
  };

  const handleEdit = () => {
    navigate(`/cashback/${id}/edit`);
  };

  const handleDelete = () => {
    if (window.confirm('Xóa yêu cầu cashback này?')) {
      console.log('Delete cashback:', id);
      navigate('/cashback');
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/cashback')}
              className="mr-4 p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Chi tiết Cashback</h1>
              <p className="text-gray-600">ID: {cashbackRequest.id}</p>
            </div>
          </div>
          <div className="flex space-x-2 mt-4 sm:mt-0">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <Printer className="h-4 w-4 mr-2" />
              In
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <Share2 className="h-4 w-4 mr-2" />
              Chia sẻ
            </button>
            <button
              onClick={handleEdit}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              <Edit className="h-4 w-4 mr-2" />
              Chỉnh sửa
            </button>
          </div>
        </div>
      </div>

      {/* Status Banner */}
      <div className={`mb-6 p-4 rounded-lg border ${getStatusColor(cashbackRequest.cashback.status).replace('bg-', 'bg-').replace('text-', 'border-')}`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center mb-2 sm:mb-0">
            {getStatusIcon(cashbackRequest.cashback.status)}
            <div className="ml-3">
              <h3 className="text-lg font-semibold">
                {getStatusLabel(cashbackRequest.cashback.status)}
              </h3>
              <p className="text-sm">
                {cashbackRequest.cashback.status === 'approved' 
                  ? `Đã xử lý vào ${cashbackRequest.cashback.dateProcessed}`
                  : cashbackRequest.cashback.status === 'pending'
                  ? `Đang chờ xử lý - Ước tính: ${cashbackRequest.cashback.estimatedTime}`
                  : 'Đang xử lý'}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">{cashbackRequest.cashback.amount}</div>
            <p className="text-sm text-gray-600">Cashback</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2">
          {/* Tabs */}
          <div className="bg-white rounded-lg shadow mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex overflow-x-auto">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3 px-6 text-sm font-medium border-b-2 whitespace-nowrap flex items-center ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <tab.icon className="h-4 w-4 mr-2" />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {/* Details Tab */}
              {activeTab === 'details' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-4">Thông tin đơn hàng</h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Mã đơn hàng</p>
                          <p className="text-sm font-medium text-gray-900">{cashbackRequest.order.id}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Nền tảng</p>
                          <p className="text-sm font-medium text-gray-900">{cashbackRequest.order.platform}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Tổng đơn hàng</p>
                          <p className="text-sm font-medium text-gray-900">{cashbackRequest.order.amount}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Ngày mua</p>
                          <p className="text-sm font-medium text-gray-900">{cashbackRequest.order.date}</p>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <p className="text-sm font-medium text-gray-900 mb-2">Sản phẩm:</p>
                        <div className="space-y-2">
                          {cashbackRequest.order.items.map((item, index) => (
                            <div key={index} className="flex justify-between text-sm">
                              <span className="text-gray-600">{item.name} × {item.quantity}</span>
                              <span className="text-gray-900">{item.price}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-4">Thông tin cashback</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-blue-50 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <Percent className="h-5 w-5 text-blue-600 mr-2" />
                          <span className="text-sm font-medium text-blue-800">Tỷ lệ cashback</span>
                        </div>
                        <div className="text-2xl font-bold text-blue-900">{cashbackRequest.cashback.rate}%</div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                          <span className="text-sm font-medium text-green-800">Số tiền nhận</span>
                        </div>
                        <div className="text-2xl font-bold text-green-900">{cashbackRequest.cashback.amount}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-4">Thông tin thanh toán</h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center mb-3">
                        <CreditCard className="h-5 w-5 text-gray-600 mr-2" />
                        <span className="text-sm font-medium text-gray-900">{cashbackRequest.cashback.paymentMethod}</span>
                      </div>
                      <p className="text-sm text-gray-600">{cashbackRequest.cashback.accountInfo}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Proof Tab */}
              {activeTab === 'proof' && (
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Chứng từ đã tải lên</h3>
                  {cashbackRequest.cashback.proof.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {cashbackRequest.cashback.proof.map((file, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <FileText className="h-6 w-6 text-gray-400" />
                            <button className="text-blue-600 hover:text-blue-800">
                              <Eye className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="text-sm font-medium text-gray-900 truncate">{file}</p>
                          <button className="mt-2 text-xs text-blue-600 hover:text-blue-800">
                            <Download className="h-3 w-3 inline mr-1" />
                            Tải xuống
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Paperclip className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">Chưa có chứng từ nào được tải lên</p>
                    </div>
                  )}
                </div>
              )}

              {/* History Tab */}
              {activeTab === 'history' && (
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Lịch sử xử lý</h3>
                  <div className="space-y-4">
                    {cashbackRequest.history.map((event, index) => (
                      <div key={index} className="flex items-start border-l-4 border-blue-500 pl-4 py-2">
                        <div className="h-2 w-2 rounded-full bg-blue-500 mt-2 mr-3"></div>
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <p className="text-sm font-medium text-gray-900">{event.action}</p>
                            <span className="text-xs text-gray-500">{event.time}</span>
                          </div>
                          <p className="text-xs text-gray-500">Bởi: {event.user}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Notes Tab */}
              {activeTab === 'notes' && (
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-4">Ghi chú nội bộ</h3>
                  <textarea
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    rows={6}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="Thêm ghi chú về yêu cầu cashback này..."
                  />
                  <div className="mt-4 flex justify-end">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">
                      Lưu ghi chú
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          {/* User Info */}
          <div className="bg-white rounded-lg shadow mb-6">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-sm font-medium text-gray-900">Thông tin người dùng</h3>
            </div>
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-900">{cashbackRequest.user.name}</p>
                  <p className="text-sm text-gray-500">ID: {cashbackRequest.user.id}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center text-sm">
                  <Mail className="h-4 w-4 text-gray-400 mr-2" />
                  <a href={`mailto:${cashbackRequest.user.email}`} className="text-blue-600 hover:text-blue-800">
                    {cashbackRequest.user.email}
                  </a>
                </div>
                <div className="flex items-center text-sm">
                  <Phone className="h-4 w-4 text-gray-400 mr-2" />
                  <span className="text-gray-900">{cashbackRequest.user.phone}</span>
                </div>
                <div className="flex items-center text-sm">
                  <Award className="h-4 w-4 text-gray-400 mr-2" />
                  <span className="text-gray-900">Hạng {cashbackRequest.user.tier}</span>
                </div>
              </div>

              <button className="w-full mt-6 py-2 px-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                Xem hồ sơ người dùng
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-900 mb-4">Hành động nhanh</h3>
            <div className="space-y-3">
              {cashbackRequest.cashback.status === 'pending' && (
                <>
                  <button
                    onClick={handleApprove}
                    className="w-full flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700"
                  >
                    <Check className="h-4 w-4 mr-2" />
                    Duyệt cashback
                  </button>
                  <button
                    onClick={handleReject}
                    className="w-full flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Từ chối
                  </button>
                </>
              )}
              <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                <RefreshCw className="h-4 w-4 mr-2" />
                Chuyển trạng thái
              </button>
              <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                <MessageSquare className="h-4 w-4 mr-2" />
                Gửi tin nhắn
              </button>
              <button
                onClick={handleDelete}
                className="w-full flex items-center justify-center px-4 py-2 border border-red-300 text-red-700 rounded-md text-sm font-medium hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Xóa yêu cầu
              </button>
            </div>

            {/* Timeline */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h4 className="text-sm font-medium text-gray-900 mb-3">Timeline</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Ngày gửi</span>
                  <span className="font-medium">{cashbackRequest.cashback.dateSubmitted}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Ngày xử lý</span>
                  <span className="font-medium">
                    {cashbackRequest.cashback.dateProcessed || 'Chưa xử lý'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Thời gian xử lý</span>
                  <span className="font-medium">{cashbackRequest.cashback.estimatedTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CashbackDetail;