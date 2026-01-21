import React, { useState } from 'react';
import {
    User,
    Mail,
    Phone,
    Calendar,
    MapPin,
    Shield,
    Edit2,
    Save,
    X,
    Camera,
    Lock,
    Bell,
    Globe,
    FileText,
    Key,
    LogOut,
    CheckCircle,
    AlertCircle,
    Download,
    Settings,
    Eye,
} from 'lucide-react';

const AdminProfile: React.FC = () => {
    const [activeTab, setActiveTab] = useState('personal');
    const [isEditing, setIsEditing] = useState(false);
    const [isChangingPassword, setIsChangingPassword] = useState(false);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

    // Admin profile data
    const [profileData, setProfileData] = useState({
        // Personal Information
        avatar: 'https://via.placeholder.com/150',
        fullName: 'Nguyễn Văn Admin',
        email: 'admin@company.com',
        phone: '+84 123 456 789',
        birthDate: '1990-01-15',
        gender: 'male',
        address: '123 Đường ABC, Quận 1, TP. Hồ Chí Minh',

        // Account Information
        username: 'admin_master',
        role: 'Super Admin',
        department: 'Quản trị hệ thống',
        joinDate: '2022-03-01',
        lastLogin: '2024-01-15 14:30:00',
        status: 'active',

        // Security Settings
        twoFactorEnabled: true,
        loginNotifications: true,
        emailNotifications: true,
        sessionTimeout: 30,

        // Preferences
        language: 'vi',
        timezone: 'Asia/Ho_Chi_Minh',
        dateFormat: 'dd/MM/yyyy',
        theme: 'light',

        // Statistics
        tasksCreated: 156,
        tasksManaged: 342,
        usersManaged: 1250,
        systemLogins: 2345,
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setProfileData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPasswordData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSaveProfile = () => {
        // In real app, send API request here
        if (avatarPreview) {
            setProfileData(prev => ({
                ...prev,
                avatar: avatarPreview
            }));
        }
        setIsEditing(false);
    };

    const handleSavePassword = () => {
        // Validate passwords
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert('Mật khẩu mới không khớp!');
            return;
        }

        // In real app, send API request here
        console.log('Changing password...');
        setIsChangingPassword(false);
        setPasswordData({
            currentPassword: '',
            newPassword: '',
            confirmPassword: '',
        });
    };

    const handleLogout = () => {
        if (window.confirm('Bạn có chắc chắn muốn đăng xuất?')) {
            // Handle logout logic
            console.log('Logging out...');
            window.location.href = '/login';
        }
    };

    const activityLogs = [
        {
            id: 1,
            action: 'Đăng nhập hệ thống',
            timestamp: '2024-01-15 14:30:00',
            ip: '192.168.1.100',
            device: 'Chrome trên Windows',
        },
        {
            id: 2,
            action: 'Tạo nhiệm vụ mới',
            details: 'TSK045 - Review sản phẩm',
            timestamp: '2024-01-15 10:15:00',
        },
        {
            id: 3,
            action: 'Cập nhật thông tin người dùng',
            details: 'USER123 - Nguyễn Văn A',
            timestamp: '2024-01-14 16:45:00',
        },
        {
            id: 4,
            action: 'Xuất báo cáo tháng',
            timestamp: '2024-01-14 09:30:00',
        },
        {
            id: 5,
            action: 'Cấu hình hệ thống',
            details: 'Cập nhật cài đặt email',
            timestamp: '2024-01-13 11:20:00',
        },
    ];

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Hồ Sơ Quản Trị Viên</h1>
                        <p className="mt-2 text-gray-600">
                            Quản lý thông tin cá nhân và cài đặt tài khoản
                        </p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="inline-flex items-center px-4 py-2 border border-red-300 text-red-700 rounded-md text-sm font-medium bg-white hover:bg-red-50"
                    >
                        <LogOut className="h-4 w-4 mr-2" />
                        Đăng xuất
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Profile Card */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-lg shadow sticky top-6">
                        {/* Avatar Section */}
                        <div className="p-6 text-center border-b border-gray-200">
                            <div className="relative inline-block">
                                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4">
                                    <img
                                        src={avatarPreview || profileData.avatar}
                                        alt="Admin Avatar"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                {isEditing && (
                                    <label className="absolute bottom-2 right-2 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700">
                                        <Camera className="h-4 w-4" />
                                        <input
                                            type="file"
                                            className="hidden"
                                            accept="image/*"
                                            onChange={handleAvatarChange}
                                        />
                                    </label>
                                )}
                            </div>

                            <h2 className="text-xl font-bold text-gray-900">{profileData.fullName}</h2>
                            <p className="text-gray-600 mt-1">{profileData.role}</p>
                            <p className="text-sm text-gray-500 mt-1">{profileData.department}</p>

                            <div className="mt-4">
                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${profileData.status === 'active'
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'}`}>
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                    {profileData.status === 'active' ? 'Đang hoạt động' : 'Tạm khóa'}
                                </span>
                            </div>
                        </div>

                        {/* Stats Section */}
                        <div className="p-6 border-b border-gray-200">
                            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">
                                Thống kê hoạt động
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <FileText className="h-5 w-5 text-blue-500 mr-3" />
                                        <div>
                                            <p className="text-sm text-gray-600">Nhiệm vụ đã tạo</p>
                                            <p className="text-lg font-semibold text-gray-900">{profileData.tasksCreated}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <FileText className="h-5 w-5 text-green-500 mr-3" />
                                        <div>
                                            <p className="text-sm text-gray-600">Nhiệm vụ quản lý</p>
                                            <p className="text-lg font-semibold text-gray-900">{profileData.tasksManaged}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <User className="h-5 w-5 text-purple-500 mr-3" />
                                        <div>
                                            <p className="text-sm text-gray-600">Người dùng quản lý</p>
                                            <p className="text-lg font-semibold text-gray-900">{profileData.usersManaged}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <Key className="h-5 w-5 text-yellow-500 mr-3" />
                                        <div>
                                            <p className="text-sm text-gray-600">Lần đăng nhập</p>
                                            <p className="text-lg font-semibold text-gray-900">{profileData.systemLogins}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="p-6">
                            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">
                                Thông tin liên hệ
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center">
                                    <Mail className="h-4 w-4 text-gray-400 mr-3" />
                                    <span className="text-sm text-gray-600">{profileData.email}</span>
                                </div>
                                <div className="flex items-center">
                                    <Phone className="h-4 w-4 text-gray-400 mr-3" />
                                    <span className="text-sm text-gray-600">{profileData.phone}</span>
                                </div>
                                <div className="flex items-center">
                                    <MapPin className="h-4 w-4 text-gray-400 mr-3" />
                                    <span className="text-sm text-gray-600">{profileData.address}</span>
                                </div>
                                <div className="flex items-center">
                                    <Calendar className="h-4 w-4 text-gray-400 mr-3" />
                                    <span className="text-sm text-gray-600">
                                        Tham gia: {new Date(profileData.joinDate).toLocaleDateString('vi-VN')}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Tabs Content */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-lg shadow">
                        {/* Tabs Navigation */}
                        <div className="border-b border-gray-200">
                            <nav className="flex -mb-px">
                                <button
                                    onClick={() => setActiveTab('personal')}
                                    className={`py-4 px-6 text-sm font-medium border-b-2 ${activeTab === 'personal'
                                        ? 'border-blue-500 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }`}
                                >
                                    Thông tin cá nhân
                                </button>
                                <button
                                    onClick={() => setActiveTab('security')}
                                    className={`py-4 px-6 text-sm font-medium border-b-2 ${activeTab === 'security'
                                        ? 'border-blue-500 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }`}
                                >
                                    Bảo mật
                                </button>
                                <button
                                    onClick={() => setActiveTab('preferences')}
                                    className={`py-4 px-6 text-sm font-medium border-b-2 ${activeTab === 'preferences'
                                        ? 'border-blue-500 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }`}
                                >
                                    Tùy chỉnh
                                </button>
                                <button
                                    onClick={() => setActiveTab('activity')}
                                    className={`py-4 px-6 text-sm font-medium border-b-2 ${activeTab === 'activity'
                                        ? 'border-blue-500 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }`}
                                >
                                    Lịch sử hoạt động
                                </button>
                            </nav>
                        </div>

                        {/* Tab Content */}
                        <div className="p-6">
                            {/* Personal Information Tab */}
                            {activeTab === 'personal' && (
                                <div>
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-lg font-semibold text-gray-900">Thông tin cá nhân</h2>
                                        {!isEditing ? (
                                            <button
                                                onClick={() => setIsEditing(true)}
                                                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                            >
                                                <Edit2 className="h-4 w-4 mr-2" />
                                                Chỉnh sửa
                                            </button>
                                        ) : (
                                            <div className="flex space-x-3">
                                                <button
                                                    onClick={() => {
                                                        setIsEditing(false);
                                                        setAvatarPreview(null);
                                                    }}
                                                    className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                                >
                                                    <X className="h-4 w-4 mr-2" />
                                                    Hủy
                                                </button>
                                                <button
                                                    onClick={handleSaveProfile}
                                                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                                                >
                                                    <Save className="h-4 w-4 mr-2" />
                                                    Lưu thay đổi
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Họ và tên *
                                                </label>
                                                <input
                                                    type="text"
                                                    name="fullName"
                                                    value={profileData.fullName}
                                                    onChange={handleInputChange}
                                                    disabled={!isEditing}
                                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Email *
                                                </label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={profileData.email}
                                                    onChange={handleInputChange}
                                                    disabled={!isEditing}
                                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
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
                                                    value={profileData.phone}
                                                    onChange={handleInputChange}
                                                    disabled={!isEditing}
                                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Ngày sinh
                                                </label>
                                                <input
                                                    type="date"
                                                    name="birthDate"
                                                    value={profileData.birthDate}
                                                    onChange={handleInputChange}
                                                    disabled={!isEditing}
                                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Giới tính
                                            </label>
                                            <div className="flex space-x-4">
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="gender"
                                                        value="male"
                                                        checked={profileData.gender === 'male'}
                                                        onChange={handleInputChange}
                                                        disabled={!isEditing}
                                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                                    />
                                                    <span className="ml-2 text-sm text-gray-700">Nam</span>
                                                </label>
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="gender"
                                                        value="female"
                                                        checked={profileData.gender === 'female'}
                                                        onChange={handleInputChange}
                                                        disabled={!isEditing}
                                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                                    />
                                                    <span className="ml-2 text-sm text-gray-700">Nữ</span>
                                                </label>
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="gender"
                                                        value="other"
                                                        checked={profileData.gender === 'other'}
                                                        onChange={handleInputChange}
                                                        disabled={!isEditing}
                                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                                    />
                                                    <span className="ml-2 text-sm text-gray-700">Khác</span>
                                                </label>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Địa chỉ
                                            </label>
                                            <textarea
                                                name="address"
                                                value={profileData.address}
                                                onChange={handleInputChange}
                                                disabled={!isEditing}
                                                rows={3}
                                                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Chức vụ
                                                </label>
                                                <input
                                                    type="text"
                                                    value={profileData.role}
                                                    disabled
                                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 text-gray-500 sm:text-sm"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Phòng ban
                                                </label>
                                                <input
                                                    type="text"
                                                    value={profileData.department}
                                                    disabled
                                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 text-gray-500 sm:text-sm"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Security Tab */}
                            {activeTab === 'security' && (
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Cài đặt bảo mật</h2>

                                    <div className="space-y-6">
                                        {/* Password Change Section */}
                                        <div className="border border-gray-200 rounded-lg p-6">
                                            <div className="flex items-center justify-between mb-4">
                                                <div>
                                                    <h3 className="text-md font-medium text-gray-900 flex items-center">
                                                        <Lock className="h-5 w-5 text-gray-400 mr-2" />
                                                        Đổi mật khẩu
                                                    </h3>
                                                    <p className="text-sm text-gray-500 mt-1">
                                                        Cập nhật mật khẩu để bảo vệ tài khoản
                                                    </p>
                                                </div>
                                                {!isChangingPassword ? (
                                                    <button
                                                        onClick={() => setIsChangingPassword(true)}
                                                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                                    >
                                                        Đổi mật khẩu
                                                    </button>
                                                ) : (
                                                    <div className="flex space-x-2">
                                                        <button
                                                            onClick={() => {
                                                                setIsChangingPassword(false);
                                                                setPasswordData({
                                                                    currentPassword: '',
                                                                    newPassword: '',
                                                                    confirmPassword: '',
                                                                });
                                                            }}
                                                            className="inline-flex items-center px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
                                                        >
                                                            Hủy
                                                        </button>
                                                        <button
                                                            onClick={handleSavePassword}
                                                            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                                                        >
                                                            Lưu mật khẩu
                                                        </button>
                                                    </div>
                                                )}
                                            </div>

                                            {isChangingPassword && (
                                                <div className="space-y-4 mt-4">
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                                            Mật khẩu hiện tại *
                                                        </label>
                                                        <input
                                                            type="password"
                                                            name="currentPassword"
                                                            value={passwordData.currentPassword}
                                                            onChange={handlePasswordChange}
                                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                                            Mật khẩu mới *
                                                        </label>
                                                        <input
                                                            type="password"
                                                            name="newPassword"
                                                            value={passwordData.newPassword}
                                                            onChange={handlePasswordChange}
                                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                                            Xác nhận mật khẩu mới *
                                                        </label>
                                                        <input
                                                            type="password"
                                                            name="confirmPassword"
                                                            value={passwordData.confirmPassword}
                                                            onChange={handlePasswordChange}
                                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                        />
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        <p>• Mật khẩu phải có ít nhất 8 ký tự</p>
                                                        <p>• Bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt</p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Two-Factor Authentication */}
                                        <div className="border border-gray-200 rounded-lg p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h3 className="text-md font-medium text-gray-900 flex items-center">
                                                        <Shield className="h-5 w-5 text-gray-400 mr-2" />
                                                        Xác thực hai yếu tố (2FA)
                                                    </h3>
                                                    <p className="text-sm text-gray-500 mt-1">
                                                        Bảo vệ tài khoản bằng mã xác thực từ ứng dụng
                                                    </p>
                                                </div>
                                                <div className="flex items-center">
                                                    <span className={`text-sm font-medium mr-3 ${profileData.twoFactorEnabled ? 'text-green-600' : 'text-gray-500'}`}>
                                                        {profileData.twoFactorEnabled ? 'Đã bật' : 'Đã tắt'}
                                                    </span>
                                                    <button className="relative inline-flex h-6 w-11 items-center rounded-full">
                                                        <input
                                                            type="checkbox"
                                                            checked={profileData.twoFactorEnabled}
                                                            onChange={(e) => setProfileData(prev => ({
                                                                ...prev,
                                                                twoFactorEnabled: e.target.checked
                                                            }))}
                                                            className="peer sr-only"
                                                        />
                                                        <span className={`inline-block h-4 w-4 transform rounded-full transition-transform ${profileData.twoFactorEnabled
                                                            ? 'translate-x-6 bg-blue-600'
                                                            : 'translate-x-1 bg-gray-300'
                                                            }`} />
                                                        <span className={`h-6 w-11 rounded-full transition-colors ${profileData.twoFactorEnabled
                                                            ? 'bg-blue-200'
                                                            : 'bg-gray-200'
                                                            }`} />
                                                    </button>
                                                </div>
                                            </div>
                                            {!profileData.twoFactorEnabled && (
                                                <button className="mt-4 text-sm text-blue-600 hover:text-blue-800">
                                                    Thiết lập xác thực hai yếu tố
                                                </button>
                                            )}
                                        </div>

                                        {/* Login Sessions */}
                                        <div className="border border-gray-200 rounded-lg p-6">
                                            <h3 className="text-md font-medium text-gray-900 mb-4 flex items-center">
                                                <Key className="h-5 w-5 text-gray-400 mr-2" />
                                                Phiên đăng nhập hiện tại
                                            </h3>
                                            <div className="bg-gray-50 rounded-lg p-4">
                                                <div className="flex items-center justify-between mb-2">
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900">Đăng nhập gần nhất</p>
                                                        <p className="text-sm text-gray-600">
                                                            {new Date(profileData.lastLogin).toLocaleString('vi-VN')}
                                                        </p>
                                                    </div>
                                                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                                                        <CheckCircle className="h-3 w-3 mr-1" />
                                                        Hoạt động
                                                    </span>
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    <p>IP: 192.168.1.100</p>
                                                    <p>Thiết bị: Chrome trên Windows</p>
                                                    <p>Vị trí: TP. Hồ Chí Minh, Vietnam</p>
                                                </div>
                                            </div>
                                            <button className="mt-4 text-sm text-blue-600 hover:text-blue-800">
                                                Xem tất cả phiên đăng nhập
                                            </button>
                                        </div>

                                        {/* Notifications Settings */}
                                        <div className="border border-gray-200 rounded-lg p-6">
                                            <h3 className="text-md font-medium text-gray-900 mb-4 flex items-center">
                                                <Bell className="h-5 w-5 text-gray-400 mr-2" />
                                                Cài đặt thông báo
                                            </h3>
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900">Thông báo đăng nhập</p>
                                                        <p className="text-sm text-gray-500">Nhận thông báo khi có đăng nhập mới</p>
                                                    </div>
                                                    <button className="relative inline-flex h-6 w-11 items-center rounded-full">
                                                        <input
                                                            type="checkbox"
                                                            checked={profileData.loginNotifications}
                                                            onChange={(e) => setProfileData(prev => ({
                                                                ...prev,
                                                                loginNotifications: e.target.checked
                                                            }))}
                                                            className="peer sr-only"
                                                        />
                                                        <span className={`inline-block h-4 w-4 transform rounded-full transition-transform ${profileData.loginNotifications
                                                            ? 'translate-x-6 bg-blue-600'
                                                            : 'translate-x-1 bg-gray-300'
                                                            }`} />
                                                        <span className={`h-6 w-11 rounded-full transition-colors ${profileData.loginNotifications
                                                            ? 'bg-blue-200'
                                                            : 'bg-gray-200'
                                                            }`} />
                                                    </button>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900">Thông báo qua email</p>
                                                        <p className="text-sm text-gray-500">Gửi thông báo quan trọng qua email</p>
                                                    </div>
                                                    <button className="relative inline-flex h-6 w-11 items-center rounded-full">
                                                        <input
                                                            type="checkbox"
                                                            checked={profileData.emailNotifications}
                                                            onChange={(e) => setProfileData(prev => ({
                                                                ...prev,
                                                                emailNotifications: e.target.checked
                                                            }))}
                                                            className="peer sr-only"
                                                        />
                                                        <span className={`inline-block h-4 w-4 transform rounded-full transition-transform ${profileData.emailNotifications
                                                            ? 'translate-x-6 bg-blue-600'
                                                            : 'translate-x-1 bg-gray-300'
                                                            }`} />
                                                        <span className={`h-6 w-11 rounded-full transition-colors ${profileData.emailNotifications
                                                            ? 'bg-blue-200'
                                                            : 'bg-gray-200'
                                                            }`} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Preferences Tab */}
                            {activeTab === 'preferences' && (
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Tùy chỉnh hệ thống</h2>

                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Ngôn ngữ
                                                </label>
                                                <select
                                                    name="language"
                                                    value={profileData.language}
                                                    onChange={handleInputChange}
                                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                >
                                                    <option value="vi">Tiếng Việt</option>
                                                    <option value="en">English</option>
                                                    <option value="ja">日本語</option>
                                                    <option value="ko">한국어</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Múi giờ
                                                </label>
                                                <select
                                                    name="timezone"
                                                    value={profileData.timezone}
                                                    onChange={handleInputChange}
                                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                >
                                                    <option value="Asia/Ho_Chi_Minh">(GMT+7) Hà Nội, Hồ Chí Minh</option>
                                                    <option value="Asia/Tokyo">(GMT+9) Tokyo, Osaka</option>
                                                    <option value="America/New_York">(GMT-5) New York</option>
                                                    <option value="Europe/London">(GMT+0) London</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Định dạng ngày
                                                </label>
                                                <select
                                                    name="dateFormat"
                                                    value={profileData.dateFormat}
                                                    onChange={handleInputChange}
                                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                >
                                                    <option value="dd/MM/yyyy">dd/MM/yyyy (31/12/2023)</option>
                                                    <option value="MM/dd/yyyy">MM/dd/yyyy (12/31/2023)</option>
                                                    <option value="yyyy-MM-dd">yyyy-MM-dd (2023-12-31)</option>
                                                    <option value="dd MMM yyyy">dd MMM yyyy (31 Dec 2023)</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Giao diện
                                                </label>
                                                <select
                                                    name="theme"
                                                    value={profileData.theme}
                                                    onChange={handleInputChange}
                                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                                >
                                                    <option value="light">Sáng</option>
                                                    <option value="dark">Tối</option>
                                                    <option value="auto">Tự động theo hệ thống</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Thời gian timeout phiên làm việc (phút)
                                            </label>
                                            <div className="flex items-center">
                                                <input
                                                    type="range"
                                                    name="sessionTimeout"
                                                    min="5"
                                                    max="120"
                                                    step="5"
                                                    value={profileData.sessionTimeout}
                                                    onChange={handleInputChange}
                                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                                />
                                                <span className="ml-4 text-sm font-medium text-gray-900">
                                                    {profileData.sessionTimeout} phút
                                                </span>
                                            </div>
                                            <p className="text-xs text-gray-500 mt-2">
                                                Thời gian không hoạt động trước khi tự động đăng xuất
                                            </p>
                                        </div>

                                        <div className="border border-gray-200 rounded-lg p-6">
                                            <h3 className="text-md font-medium text-gray-900 mb-4 flex items-center">
                                                <Globe className="h-5 w-5 text-gray-400 mr-2" />
                                                Xuất dữ liệu
                                            </h3>
                                            <p className="text-sm text-gray-600 mb-4">
                                                Tải xuống tất cả dữ liệu cá nhân của bạn
                                            </p>
                                            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                                <Download className="h-4 w-4 mr-2" />
                                                Xuất dữ liệu cá nhân
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Activity Log Tab */}
                            {activeTab === 'activity' && (
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Lịch sử hoạt động</h2>

                                    <div className="space-y-4">
                                        {activityLogs.map((log) => (
                                            <div key={log.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <div className="flex items-center">
                                                            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${log.action.includes('Đăng nhập') ? 'bg-blue-100' :
                                                                log.action.includes('Tạo') ? 'bg-green-100' :
                                                                    log.action.includes('Cập nhật') ? 'bg-yellow-100' :
                                                                        log.action.includes('Xuất') ? 'bg-purple-100' : 'bg-gray-100'
                                                                }`}>
                                                                {log.action.includes('Đăng nhập') && <Key className="h-4 w-4 text-blue-600" />}
                                                                {log.action.includes('Tạo') && <FileText className="h-4 w-4 text-green-600" />}
                                                                {log.action.includes('Cập nhật') && <Edit2 className="h-4 w-4 text-yellow-600" />}
                                                                {log.action.includes('Xuất') && <Download className="h-4 w-4 text-purple-600" />}
                                                                {log.action.includes('Cấu hình') && <Settings className="h-4 w-4 text-gray-600" />}
                                                            </div>
                                                            <div className="ml-3">
                                                                <p className="text-sm font-medium text-gray-900">
                                                                    {log.action}
                                                                </p>
                                                                {log.details && (
                                                                    <p className="text-sm text-gray-600">{log.details}</p>
                                                                )}
                                                                <p className="text-xs text-gray-500 mt-1">
                                                                    {new Date(log.timestamp).toLocaleString('vi-VN')}
                                                                    {log.ip && ` • IP: ${log.ip}`}
                                                                    {log.device && ` • ${log.device}`}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <button className="text-gray-400 hover:text-gray-600">
                                                        <Eye className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 flex items-center justify-between">
                                        <p className="text-sm text-gray-600">
                                            Hiển thị 5 hoạt động gần nhất
                                        </p>
                                        <button className="text-sm text-blue-600 hover:text-blue-800">
                                            Xem tất cả hoạt động
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminProfile;