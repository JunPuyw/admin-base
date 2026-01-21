import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Save,
    Trash2,
    Mail,
    Phone,
    Calendar,
    MapPin,
    Lock,
    CheckCircle,
    XCircle,
    Upload,
    User,
    Shield,
    CreditCard,
    Globe,
    Eye,
    EyeOff,
    RefreshCw,
    Bell,
    Key,
    Award,
    Star,
    History,
    Download,
    Ban,
    Unlock,
    UserCheck,
} from 'lucide-react';

const UserEdit: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [activeTab, setActiveTab] = useState('profile');

    // Mock user data - in real app, fetch from API
    const [userData, setUserData] = useState({
        id: id || '',
        name: 'Nguyễn Văn A',
        email: 'nguyenvana@email.com',
        phone: '0912345678',
        birthday: '1990-05-20',
        gender: 'male',
        address: '123 Đường ABC, Quận 1, TP.HCM',
        tier: 'gold',
        status: 'active',
        joinDate: '2023-05-15',
        lastActive: '2023-10-15 14:30',
        totalSpent: '₫15,200,000',
        totalOrders: 24,
        totalCashback: '₫1,520,000',
        totalGifts: 5,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nguyen',
        referralCode: 'REF123456',
        referredUsers: 8,
        emailVerified: true,
        phoneVerified: true,
        twoFactorEnabled: false,
        notifications: {
            email: true,
            push: true,
            sms: false,
        },
    });

    const [formData, setFormData] = useState({ ...userData });
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        // Simulate API fetch
        setTimeout(() => {
            setLoading(false);
        }, 500);
    }, [id]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;

        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => ({
                ...prev,
                [parent]: {
                    ...(prev[parent as keyof typeof prev] as object),
                    [child]: type === 'checkbox' ? checked : value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : value
            }));
        }

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
        setSuccessMessage('');
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPasswordData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Vui lòng nhập tên';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Vui lòng nhập email';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email không hợp lệ';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Vui lòng nhập số điện thoại';
        } else if (!/^\d{10}$/.test(formData.phone)) {
            newErrors.phone = 'Số điện thoại phải có 10 chữ số';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validatePassword = () => {
        const newErrors: Record<string, string> = {};

        if (passwordData.newPassword && passwordData.newPassword.length < 6) {
            newErrors.newPassword = 'Mật khẩu phải có ít nhất 6 ký tự';
        }

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            newErrors.confirmPassword = 'Mật khẩu không khớp';
        }

        setErrors(prev => ({ ...prev, ...newErrors }));
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setSaving(true);
        // Simulate API call
        setTimeout(() => {
            setSaving(false);
            setSuccessMessage('Cập nhật thông tin thành công!');
            setUserData({ ...formData });

            // Clear success message after 3 seconds
            setTimeout(() => {
                setSuccessMessage('');
            }, 3000);
        }, 1000);
    };

    const handlePasswordSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validatePassword()) {
            return;
        }

        setSaving(true);
        // Simulate API call
        setTimeout(() => {
            setSaving(false);
            setSuccessMessage('Đổi mật khẩu thành công!');
            setPasswordData({
                currentPassword: '',
                newPassword: '',
                confirmPassword: '',
            });

            setTimeout(() => {
                setSuccessMessage('');
            }, 3000);
        }, 1000);
    };

    const handleResetPassword = () => {
        if (window.confirm('Gửi email reset mật khẩu cho người dùng này?')) {
            setSaving(true);
            setTimeout(() => {
                setSaving(false);
                setSuccessMessage('Đã gửi email reset mật khẩu!');
                setTimeout(() => {
                    setSuccessMessage('');
                }, 3000);
            }, 800);
        }
    };

    const handleToggleStatus = () => {
        const newStatus = formData.status === 'active' ? 'inactive' : 'active';
        const confirmMessage = newStatus === 'active'
            ? 'Kích hoạt tài khoản này?'
            : 'Vô hiệu hóa tài khoản này?';

        if (window.confirm(confirmMessage)) {
            setFormData(prev => ({ ...prev, status: newStatus }));
            setSuccessMessage(`Đã ${newStatus === 'active' ? 'kích hoạt' : 'vô hiệu hóa'} tài khoản!`);
            setTimeout(() => {
                setSuccessMessage('');
            }, 3000);
        }
    };

    const handleDeleteUser = () => {
        if (window.confirm('Bạn có chắc muốn xóa người dùng này? Hành động này không thể hoàn tác.')) {
            setSaving(true);
            setTimeout(() => {
                setSaving(false);
                alert('Đã xóa người dùng!');
                navigate('/users');
            }, 1000);
        }
    };

    const tabs = [
        { id: 'profile', label: 'Hồ sơ', icon: User },
        { id: 'security', label: 'Bảo mật', icon: Shield },
        { id: 'notifications', label: 'Thông báo', icon: Bell },
        { id: 'history', label: 'Lịch sử', icon: History },
    ];

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <RefreshCw className="h-8 w-8 text-blue-600 animate-spin" />
            </div>
        );
    }

    return (
        <div>
            {/* Header */}
            <div className="mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center">
                        <button
                            onClick={() => navigate('/users')}
                            className="mr-4 p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Chỉnh sửa người dùng</h1>
                            <p className="text-gray-600">ID: {userData.id}</p>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4 sm:mt-0">
                        <button
                            onClick={handleToggleStatus}
                            className={`inline-flex items-center px-4 py-2 rounded-md text-sm font-medium ${formData.status === 'active'
                                    ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                                }`}
                        >
                            {formData.status === 'active' ? (
                                <>
                                    <Ban className="h-4 w-4 mr-2" />
                                    Vô hiệu hóa
                                </>
                            ) : (
                                <>
                                    <UserCheck className="h-4 w-4 mr-2" />
                                    Kích hoạt
                                </>
                            )}
                        </button>
                        <button
                            onClick={handleResetPassword}
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            <Key className="h-4 w-4 mr-2" />
                            Reset mật khẩu
                        </button>
                        <button
                            onClick={() => navigate(`/users/${id}`)}
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            <Eye className="h-4 w-4 mr-2" />
                            Xem chi tiết
                        </button>
                        <button
                            onClick={handleDeleteUser}
                            className="inline-flex items-center px-4 py-2 border border-red-300 text-red-700 rounded-md text-sm font-medium hover:bg-red-50"
                            disabled={saving}
                        >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Xóa người dùng
                        </button>
                    </div>
                </div>
            </div>

            {/* Success Message */}
            {successMessage && (
                <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                        <p className="text-sm font-medium text-green-800">{successMessage}</p>
                    </div>
                </div>
            )}

            {/* User Status Banner */}
            <div className={`mb-6 p-4 rounded-lg ${formData.status === 'active'
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-red-50 border border-red-200'
                }`}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        {formData.status === 'active' ? (
                            <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                        ) : (
                            <XCircle className="h-5 w-5 text-red-500 mr-3" />
                        )}
                        <div>
                            <p className="text-sm font-medium">
                                {formData.status === 'active' ? 'Tài khoản đang hoạt động' : 'Tài khoản đã bị vô hiệu hóa'}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">
                                Tham gia: {formData.joinDate} • Lần hoạt động cuối: {formData.lastActive}
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{formData.totalSpent}</p>
                        <p className="text-sm text-gray-600">Tổng chi tiêu</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Left Column - Profile & Stats */}
                <div className="lg:col-span-1">
                    {/* Profile Card */}
                    <div className="bg-white rounded-lg shadow mb-6">
                        <div className="p-6">
                            <div className="flex flex-col items-center">
                                <div className="relative mb-4">
                                    <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center overflow-hidden">
                                        {formData.avatar ? (
                                            <img
                                                src={formData.avatar}
                                                alt={formData.name}
                                                className="h-24 w-24 object-cover"
                                            />
                                        ) : (
                                            <User className="h-12 w-12 text-white" />
                                        )}
                                    </div>
                                    <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-md hover:bg-gray-50">
                                        <Upload className="h-4 w-4 text-gray-600" />
                                    </button>
                                </div>
                                <h2 className="text-xl font-bold text-gray-900 text-center">{formData.name}</h2>
                                <p className="text-sm text-gray-500 text-center mt-1">{formData.email}</p>

                                <div className="mt-4 flex flex-wrap gap-2 justify-center">
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${formData.tier === 'bronze' ? 'bg-orange-100 text-orange-800' :
                                            formData.tier === 'silver' ? 'bg-gray-100 text-gray-800' :
                                                formData.tier === 'gold' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-blue-100 text-blue-800'
                                        }`}>
                                        <Award className="h-3 w-3 mr-1" />
                                        {formData.tier === 'bronze' ? 'Đồng' :
                                            formData.tier === 'silver' ? 'Bạc' :
                                                formData.tier === 'gold' ? 'Vàng' : 'Bạch kim'}
                                    </span>
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        <Star className="h-3 w-3 mr-1" />
                                        {formData.referredUsers} người giới thiệu
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-sm font-medium text-gray-900 mb-4">Thống kê nhanh</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <span className="text-sm text-gray-600">Tổng đơn hàng</span>
                                <span className="text-sm font-bold text-gray-900">{formData.totalOrders}</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <span className="text-sm text-gray-600">Cashback nhận</span>
                                <span className="text-sm font-bold text-green-600">{formData.totalCashback}</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <span className="text-sm text-gray-600">Quà đã đổi</span>
                                <span className="text-sm font-bold text-purple-600">{formData.totalGifts}</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <span className="text-sm text-gray-600">Mã giới thiệu</span>
                                <span className="text-sm font-bold text-blue-600">{formData.referralCode}</span>
                            </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <h4 className="text-sm font-medium text-gray-900 mb-3">Xác thực</h4>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Email</span>
                                    {formData.emailVerified ? (
                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                    ) : (
                                        <XCircle className="h-4 w-4 text-red-500" />
                                    )}
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Số điện thoại</span>
                                    {formData.phoneVerified ? (
                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                    ) : (
                                        <XCircle className="h-4 w-4 text-red-500" />
                                    )}
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">2FA</span>
                                    {formData.twoFactorEnabled ? (
                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                    ) : (
                                        <XCircle className="h-4 w-4 text-red-500" />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Main Content */}
                <div className="lg:col-span-3">
                    {/* Tabs */}
                    <div className="bg-white rounded-lg shadow mb-6">
                        <div className="border-b border-gray-200">
                            <nav className="flex overflow-x-auto">
                                {tabs.map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`py-3 px-6 text-sm font-medium border-b-2 whitespace-nowrap flex items-center ${activeTab === tab.id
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
                            {/* Profile Tab */}
                            {activeTab === 'profile' && (
                                <form onSubmit={handleSubmit}>
                                    <div className="space-y-6">
                                        <div>
                                            <h3 className="text-sm font-medium text-gray-900 mb-4">Thông tin cá nhân</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Họ và tên *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={handleInputChange}
                                                        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.name ? 'border-red-300' : 'border-gray-300'
                                                            }`}
                                                    />
                                                    {errors.name && (
                                                        <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                                                    )}
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Email *
                                                    </label>
                                                    <input
                                                        type="email"
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleInputChange}
                                                        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.email ? 'border-red-300' : 'border-gray-300'
                                                            }`}
                                                    />
                                                    {errors.email && (
                                                        <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                                                    )}
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Số điện thoại *
                                                    </label>
                                                    <input
                                                        type="tel"
                                                        name="phone"
                                                        value={formData.phone}
                                                        onChange={handleInputChange}
                                                        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.phone ? 'border-red-300' : 'border-gray-300'
                                                            }`}
                                                    />
                                                    {errors.phone && (
                                                        <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                                                    )}
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Ngày sinh
                                                    </label>
                                                    <input
                                                        type="date"
                                                        name="birthday"
                                                        value={formData.birthday}
                                                        onChange={handleInputChange}
                                                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Giới tính
                                                    </label>
                                                    <select
                                                        name="gender"
                                                        value={formData.gender}
                                                        onChange={handleInputChange}
                                                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                    >
                                                        <option value="male">Nam</option>
                                                        <option value="female">Nữ</option>
                                                        <option value="other">Khác</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Hạng thành viên
                                                    </label>
                                                    <select
                                                        name="tier"
                                                        value={formData.tier}
                                                        onChange={handleInputChange}
                                                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                    >
                                                        <option value="bronze">Đồng</option>
                                                        <option value="silver">Bạc</option>
                                                        <option value="gold">Vàng</option>
                                                        <option value="platinum">Bạch kim</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Địa chỉ
                                            </label>
                                            <textarea
                                                name="address"
                                                value={formData.address}
                                                onChange={handleInputChange}
                                                rows={2}
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            />
                                        </div>

                                        <div>
                                            <h3 className="text-sm font-medium text-gray-900 mb-4">Trạng thái tài khoản</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Trạng thái
                                                    </label>
                                                    <select
                                                        name="status"
                                                        value={formData.status}
                                                        onChange={handleInputChange}
                                                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                    >
                                                        <option value="active">Active</option>
                                                        <option value="inactive">Inactive</option>
                                                        <option value="pending">Pending</option>
                                                        <option value="blocked">Blocked</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Mã giới thiệu
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="referralCode"
                                                        value={formData.referralCode}
                                                        onChange={handleInputChange}
                                                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Form Actions */}
                                        <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                                            <button
                                                type="button"
                                                onClick={() => navigate('/users')}
                                                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                                disabled={saving}
                                            >
                                                Hủy
                                            </button>
                                            <button
                                                type="submit"
                                                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                                                disabled={saving}
                                            >
                                                {saving ? (
                                                    <>
                                                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                                                        Đang lưu...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Save className="h-4 w-4 mr-2" />
                                                        Lưu thay đổi
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            )}

                            {/* Security Tab */}
                            {activeTab === 'security' && (
                                <div>
                                    <div className="mb-6">
                                        <h3 className="text-sm font-medium text-gray-900 mb-4">Đổi mật khẩu</h3>
                                        <form onSubmit={handlePasswordSubmit}>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Mật khẩu mới
                                                    </label>
                                                    <div className="relative">
                                                        <input
                                                            type={showPassword ? "text" : "password"}
                                                            name="newPassword"
                                                            value={passwordData.newPassword}
                                                            onChange={handlePasswordChange}
                                                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm pr-10 ${errors.newPassword ? 'border-red-300' : 'border-gray-300'
                                                                }`}
                                                            placeholder="Để trống nếu không đổi"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => setShowPassword(!showPassword)}
                                                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                                        >
                                                            {showPassword ? (
                                                                <EyeOff className="h-4 w-4 text-gray-400" />
                                                            ) : (
                                                                <Eye className="h-4 w-4 text-gray-400" />
                                                            )}
                                                        </button>
                                                    </div>
                                                    {errors.newPassword && (
                                                        <p className="mt-1 text-sm text-red-600">{errors.newPassword}</p>
                                                    )}
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                                        Xác nhận mật khẩu
                                                    </label>
                                                    <input
                                                        type="password"
                                                        name="confirmPassword"
                                                        value={passwordData.confirmPassword}
                                                        onChange={handlePasswordChange}
                                                        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${errors.confirmPassword ? 'border-red-300' : 'border-gray-300'
                                                            }`}
                                                        placeholder="Nhập lại mật khẩu"
                                                    />
                                                    {errors.confirmPassword && (
                                                        <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex justify-end">
                                                <button
                                                    type="submit"
                                                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                                                    disabled={saving || (!passwordData.newPassword && !passwordData.confirmPassword)}
                                                >
                                                    {saving ? (
                                                        <>
                                                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                                                            Đang xử lý...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Lock className="h-4 w-4 mr-2" />
                                                            Đổi mật khẩu
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </form>
                                    </div>

                                    <div className="pt-6 border-t border-gray-200">
                                        <h3 className="text-sm font-medium text-gray-900 mb-4">Cài đặt bảo mật</h3>
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                                <div>
                                                    <div className="font-medium text-gray-900">Xác thực 2 yếu tố</div>
                                                    <div className="text-sm text-gray-500 mt-1">Bảo vệ tài khoản với 2FA</div>
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        setFormData(prev => ({ ...prev, twoFactorEnabled: !prev.twoFactorEnabled }));
                                                        setSuccessMessage(`Đã ${!formData.twoFactorEnabled ? 'bật' : 'tắt'} 2FA!`);
                                                        setTimeout(() => setSuccessMessage(''), 3000);
                                                    }}
                                                    className={`relative inline-flex h-6 w-11 items-center rounded-full ${formData.twoFactorEnabled ? 'bg-green-600' : 'bg-gray-200'
                                                        }`}
                                                >
                                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${formData.twoFactorEnabled ? 'translate-x-6' : 'translate-x-1'
                                                        }`} />
                                                </button>
                                            </div>

                                            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                                <div>
                                                    <div className="font-medium text-gray-900">Xác thực email</div>
                                                    <div className="text-sm text-gray-500 mt-1">
                                                        {formData.emailVerified ? 'Đã xác thực' : 'Chưa xác thực'}
                                                    </div>
                                                </div>
                                                <div className="flex space-x-2">
                                                    {!formData.emailVerified && (
                                                        <button className="px-3 py-1 text-sm text-blue-600 hover:text-blue-800 font-medium">
                                                            Gửi lại email
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={() => {
                                                            setFormData(prev => ({ ...prev, emailVerified: !prev.emailVerified }));
                                                            setSuccessMessage(`Đã ${!formData.emailVerified ? 'xác thực' : 'hủy xác thực'} email!`);
                                                            setTimeout(() => setSuccessMessage(''), 3000);
                                                        }}
                                                        className={`px-3 py-1 text-sm font-medium rounded-md ${formData.emailVerified
                                                                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                                                : 'bg-green-100 text-green-700 hover:bg-green-200'
                                                            }`}
                                                    >
                                                        {formData.emailVerified ? 'Hủy xác thực' : 'Đánh dấu đã xác thực'}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Notifications Tab */}
                            {activeTab === 'notifications' && (
                                <div>
                                    <h3 className="text-sm font-medium text-gray-900 mb-6">Cài đặt thông báo</h3>
                                    <div className="space-y-4">
                                        {Object.entries(formData.notifications).map(([key, value]) => (
                                            <div key={key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                                <div>
                                                    <div className="font-medium text-gray-900 capitalize">
                                                        {key === 'email' ? 'Email' :
                                                            key === 'push' ? 'Push Notification' :
                                                                key === 'sms' ? 'SMS' : key}
                                                    </div>
                                                    <div className="text-sm text-gray-500 mt-1">
                                                        Nhận thông báo qua {key === 'email' ? 'email' : key === 'push' ? 'trình duyệt' : 'tin nhắn'}
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        setFormData(prev => ({
                                                            ...prev,
                                                            notifications: {
                                                                ...prev.notifications,
                                                                [key]: !value
                                                            }
                                                        }));
                                                    }}
                                                    className={`relative inline-flex h-6 w-11 items-center rounded-full ${value ? 'bg-blue-600' : 'bg-gray-200'
                                                        }`}
                                                >
                                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${value ? 'translate-x-6' : 'translate-x-1'
                                                        }`} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-gray-200">
                                        <h3 className="text-sm font-medium text-gray-900 mb-4">Gửi thông báo tức thì</h3>
                                        <div className="space-y-3">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Tiêu đề
                                                </label>
                                                <input
                                                    type="text"
                                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                    placeholder="Nhập tiêu đề thông báo"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Nội dung
                                                </label>
                                                <textarea
                                                    rows={3}
                                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                    placeholder="Nhập nội dung thông báo"
                                                />
                                            </div>
                                            <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">
                                                Gửi thông báo
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* History Tab */}
                            {activeTab === 'history' && (
                                <div>
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-sm font-medium text-gray-900">Lịch sử hoạt động</h3>
                                        <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                            <Download className="h-4 w-4 mr-2" />
                                            Xuất log
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        {[...Array(8)].map((_, index) => (
                                            <div key={index} className="flex items-start border-l-4 border-blue-500 pl-4 py-3">
                                                <div className="h-2 w-2 rounded-full bg-blue-500 mt-2 mr-3 flex-shrink-0"></div>
                                                <div className="flex-1">
                                                    <div className="flex justify-between">
                                                        <p className="text-sm font-medium text-gray-900">
                                                            {index % 3 === 0 ? 'Đăng nhập thành công' :
                                                                index % 3 === 1 ? 'Cập nhật thông tin cá nhân' :
                                                                    'Đổi mật khẩu'}
                                                        </p>
                                                        <span className="text-xs text-gray-500">2 giờ trước</span>
                                                    </div>
                                                    <p className="text-xs text-gray-500 mt-1">
                                                        IP: 192.168.1.{index + 1} • Device: Chrome on Windows • Location: Ho Chi Minh City
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 flex justify-center">
                                        <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                            Xem thêm
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="bg-white rounded-lg shadow border border-red-200">
                        <div className="p-6">
                            <h3 className="text-sm font-medium text-red-900 mb-2">Vùng nguy hiểm</h3>
                            <p className="text-sm text-red-700 mb-4">
                                Các hành động này sẽ ảnh hưởng vĩnh viễn đến tài khoản người dùng.
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <button
                                    onClick={() => {
                                        if (window.confirm('Xóa tất cả dữ liệu cá nhân của người dùng này?')) {
                                            alert('Đã xóa dữ liệu!');
                                        }
                                    }}
                                    className="px-4 py-2 border border-red-300 text-red-700 rounded-md text-sm font-medium hover:bg-red-50"
                                >
                                    Xóa dữ liệu cá nhân
                                </button>
                                <button
                                    onClick={() => {
                                        if (window.confirm('Xuất tất cả dữ liệu của người dùng này?')) {
                                            alert('Đã xuất dữ liệu!');
                                        }
                                    }}
                                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50"
                                >
                                    Xuất dữ liệu người dùng
                                </button>
                                <button
                                    onClick={() => {
                                        if (window.confirm('Chuyển tất cả đơn hàng sang người dùng khác?')) {
                                            alert('Đã chuyển đơn hàng!');
                                        }
                                    }}
                                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50"
                                >
                                    Chuyển đơn hàng
                                </button>
                                <button
                                    onClick={() => {
                                        if (window.confirm('Reset tất cả cài đặt về mặc định?')) {
                                            alert('Đã reset cài đặt!');
                                        }
                                    }}
                                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50"
                                >
                                    Reset cài đặt
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserEdit;