import React, { useState } from 'react';
import {
    Settings as SettingsIcon,
    Save,
    Bell,
    Shield,
    User,
    Globe,
    CreditCard,
    FileText,
    Database,
    Mail,
    Lock,
    Key,
    Users,
    Eye,
    EyeOff,
    AlertCircle,
    CheckCircle,
    XCircle,
    BellRing,
    MessageSquare,
    Smartphone,
    Palette,
    Moon,
    Sun,
    RefreshCw,
    Upload,
    Download,
    Trash2,
    Plus,
    ChevronRight,
    ShieldCheck,
    Network,
    Cpu,
    Server,
    Wifi,
    Bluetooth,
} from 'lucide-react';

const Settings: React.FC = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [darkMode, setDarkMode] = useState(false);
    const [notifications, setNotifications] = useState({
        email: true,
        push: true,
        sms: false,
        marketing: false,
    });
    const [twoFactor, setTwoFactor] = useState(false);
    const [apiKey, setApiKey] = useState('sk_live_******');
    const [showApiKey, setShowApiKey] = useState(false);

    const tabs = [
        { id: 'general', label: 'Chung', icon: SettingsIcon },
        { id: 'security', label: 'Bảo mật', icon: Shield },
        { id: 'notifications', label: 'Thông báo', icon: Bell },
        { id: 'users', label: 'Người dùng & Quyền', icon: Users },
        { id: 'api', label: 'API & Webhooks', icon: Key },
        { id: 'billing', label: 'Thanh toán', icon: CreditCard },
        { id: 'advanced', label: 'Nâng cao', icon: Cpu },
    ];

    const securitySettings = [
        { id: 'password', label: 'Đổi mật khẩu', description: 'Cập nhật mật khẩu đăng nhập' },
        { id: '2fa', label: 'Xác thực 2 yếu tố', description: 'Bật/Tắt 2FA cho tài khoản' },
        { id: 'sessions', label: 'Phiên đăng nhập', description: 'Quản lý các thiết bị đã đăng nhập' },
        { id: 'ip', label: 'IP Whitelist', description: 'Danh sách IP được phép truy cập' },
    ];

    const notificationTypes = [
        { id: 'email', label: 'Email', description: 'Nhận thông báo qua email' },
        { id: 'push', label: 'Push Notification', description: 'Thông báo trên trình duyệt' },
        { id: 'sms', label: 'SMS', description: 'Nhận tin nhắn SMS' },
        { id: 'marketing', label: 'Marketing', description: 'Cập nhật và khuyến mãi' },
    ];

    const apiEndpoints = [
        { method: 'GET', endpoint: '/api/v1/users', description: 'Lấy danh sách người dùng' },
        { method: 'POST', endpoint: '/api/v1/cashback', description: 'Tạo yêu cầu cashback' },
        { method: 'PUT', endpoint: '/api/v1/gifts/{id}', description: 'Cập nhật quà tặng' },
        { method: 'DELETE', endpoint: '/api/v1/platforms/{id}', description: 'Xóa nền tảng' },
    ];

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Cài đặt Hệ thống</h1>
                        <p className="mt-2 text-gray-600">
                            Quản lý cài đặt và tùy chỉnh hệ thống
                        </p>
                    </div>
                    <button className="mt-4 sm:mt-0 inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                        <Save className="h-4 w-4 mr-2" />
                        Lưu thay đổi
                    </button>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Sidebar Tabs */}
                <div className="lg:w-64">
                    <div className="bg-white rounded-lg shadow">
                        <nav className="space-y-1 p-4">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${activeTab === tab.id
                                            ? 'bg-blue-50 text-blue-600'
                                            : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    <div className="flex items-center">
                                        <tab.icon className="h-4 w-4 mr-3" />
                                        {tab.label}
                                    </div>
                                    {activeTab === tab.id && (
                                        <ChevronRight className="h-4 w-4" />
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* System Status */}
                    <div className="bg-white rounded-lg shadow mt-6 p-6">
                        <h3 className="text-sm font-medium text-gray-900 mb-4">Trạng thái hệ thống</h3>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">API Status</span>
                                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                                    <div className="h-1.5 w-1.5 rounded-full bg-green-500 mr-1"></div>
                                    Online
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Database</span>
                                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                                    <div className="h-1.5 w-1.5 rounded-full bg-green-500 mr-1"></div>
                                    Healthy
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Uptime</span>
                                <span className="text-sm font-medium text-gray-900">99.8%</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">Version</span>
                                <span className="text-sm font-medium text-gray-900">v2.1.0</span>
                            </div>
                        </div>
                        <button className="w-full mt-4 py-2 px-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                            <RefreshCw className="h-4 w-4 inline mr-2" />
                            Kiểm tra lại
                        </button>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1">
                    {/* General Settings */}
                    {activeTab === 'general' && (
                        <div className="bg-white rounded-lg shadow">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h3 className="text-lg font-semibold text-gray-900">Cài đặt Chung</h3>
                            </div>
                            <div className="p-6 space-y-6">
                                {/* Theme Settings */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-4 flex items-center">
                                        <Palette className="h-4 w-4 mr-2 text-gray-400" />
                                        Giao diện
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer">
                                            <div className="flex items-center">
                                                <div className={`h-10 w-10 rounded-lg flex items-center justify-center mr-3 ${!darkMode ? 'bg-blue-100' : 'bg-gray-100'
                                                    }`}>
                                                    <Sun className={`h-5 w-5 ${!darkMode ? 'text-blue-600' : 'text-gray-400'}`} />
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">Sáng</div>
                                                    <div className="text-sm text-gray-500">Giao diện sáng tiêu chuẩn</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className={`border rounded-lg p-4 cursor-pointer ${darkMode ? 'border-blue-500' : 'border-gray-200 hover:border-blue-500'
                                                }`}
                                            onClick={() => setDarkMode(true)}
                                        >
                                            <div className="flex items-center">
                                                <div className={`h-10 w-10 rounded-lg flex items-center justify-center mr-3 ${darkMode ? 'bg-blue-100' : 'bg-gray-100'
                                                    }`}>
                                                    <Moon className={`h-5 w-5 ${darkMode ? 'text-blue-600' : 'text-gray-400'}`} />
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">Tối</div>
                                                    <div className="text-sm text-gray-500">Giao diện tối</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Language Settings */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-4 flex items-center">
                                        <Globe className="h-4 w-4 mr-2 text-gray-400" />
                                        Ngôn ngữ & Vùng
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Ngôn ngữ
                                            </label>
                                            <select className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                                                <option value="vi">Tiếng Việt</option>
                                                <option value="en">English</option>
                                                <option value="zh">中文</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Múi giờ
                                            </label>
                                            <select className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                                                <option value="Asia/Ho_Chi_Minh">(GMT+7) Ho Chi Minh City</option>
                                                <option value="Asia/Hanoi">(GMT+7) Hanoi</option>
                                                <option value="Asia/Singapore">(GMT+8) Singapore</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* System Info */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-4 flex items-center">
                                        <Server className="h-4 w-4 mr-2 text-gray-400" />
                                        Thông tin Hệ thống
                                    </h4>
                                    <div className="space-y-3">
                                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                            <span className="text-sm text-gray-600">Thời gian hoạt động</span>
                                            <span className="text-sm font-medium text-gray-900">45 ngày 12 giờ</span>
                                        </div>
                                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                            <span className="text-sm text-gray-600">Bản cập nhật cuối</span>
                                            <span className="text-sm font-medium text-gray-900">2023-10-15</span>
                                        </div>
                                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                            <span className="text-sm text-gray-600">Backup cuối</span>
                                            <span className="text-sm font-medium text-gray-900">2023-10-14 23:00</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Maintenance Actions */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-4">Hành động Bảo trì</h4>
                                    <div className="flex flex-wrap gap-2">
                                        <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                                            <Database className="h-4 w-4 mr-2" />
                                            Backup Database
                                        </button>
                                        <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                                            <Upload className="h-4 w-4 mr-2" />
                                            Restore Backup
                                        </button>
                                        <button className="inline-flex items-center px-3 py-2 border border-red-300 text-red-700 rounded-md text-sm font-medium hover:bg-red-50">
                                            <Trash2 className="h-4 w-4 mr-2" />
                                            Clear Cache
                                        </button>
                                        <button className="inline-flex items-center px-3 py-2 border border-blue-300 text-blue-700 rounded-md text-sm font-medium hover:bg-blue-50">
                                            <RefreshCw className="h-4 w-4 mr-2" />
                                            System Check
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Security Settings */}
                    {activeTab === 'security' && (
                        <div className="bg-white rounded-lg shadow">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h3 className="text-lg font-semibold text-gray-900">Bảo mật & Đăng nhập</h3>
                            </div>
                            <div className="p-6 space-y-6">
                                {/* Security Status */}
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                    <div className="flex items-start">
                                        <ShieldCheck className="h-5 w-5 text-blue-400 mt-0.5 mr-3" />
                                        <div>
                                            <h4 className="text-sm font-medium text-blue-800">Tình trạng bảo mật: Tốt</h4>
                                            <p className="text-sm text-blue-700 mt-1">
                                                Tài khoản của bạn đang được bảo vệ với các biện pháp bảo mật cơ bản.
                                                Khuyến nghị bật xác thực 2 yếu tố để tăng cường bảo mật.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Security Options */}
                                <div className="space-y-4">
                                    {securitySettings.map((setting) => (
                                        <div key={setting.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300">
                                            <div>
                                                <div className="font-medium text-gray-900">{setting.label}</div>
                                                <div className="text-sm text-gray-500 mt-1">{setting.description}</div>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                {setting.id === '2fa' && (
                                                    <button
                                                        onClick={() => setTwoFactor(!twoFactor)}
                                                        className={`relative inline-flex h-6 w-11 items-center rounded-full ${twoFactor ? 'bg-blue-600' : 'bg-gray-200'
                                                            }`}
                                                    >
                                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${twoFactor ? 'translate-x-6' : 'translate-x-1'
                                                            }`} />
                                                    </button>
                                                )}
                                                {setting.id !== '2fa' && (
                                                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                                                        Quản lý
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Session Management */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-4">Phiên đăng nhập hiện tại</h4>
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <div className="flex items-center">
                                                <div className="h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center mr-3">
                                                    <Smartphone className="h-4 w-4 text-blue-600" />
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">Chrome trên Windows</div>
                                                    <div className="text-sm text-gray-500">Ho Chi Minh City • Hiện tại</div>
                                                </div>
                                            </div>
                                            <div className="text-sm text-green-600 font-medium">Active</div>
                                        </div>
                                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <div className="flex items-center">
                                                <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center mr-3">
                                                    <Smartphone className="h-4 w-4 text-gray-600" />
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">Safari trên iPhone</div>
                                                    <div className="text-sm text-gray-500">Hanoi • 2 ngày trước</div>
                                                </div>
                                            </div>
                                            <button className="text-sm text-red-600 font-medium hover:text-red-800">
                                                Đăng xuất
                                            </button>
                                        </div>
                                    </div>
                                    <button className="w-full mt-4 py-2 px-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                                        Đăng xuất tất cả các thiết bị
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Notifications Settings */}
                    {activeTab === 'notifications' && (
                        <div className="bg-white rounded-lg shadow">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h3 className="text-lg font-semibold text-gray-900">Cài đặt Thông báo</h3>
                            </div>
                            <div className="p-6 space-y-6">
                                {/* Notification Types */}
                                <div className="space-y-4">
                                    <h4 className="text-sm font-medium text-gray-900">Loại thông báo</h4>
                                    {notificationTypes.map((type) => (
                                        <div key={type.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                            <div>
                                                <div className="font-medium text-gray-900">{type.label}</div>
                                                <div className="text-sm text-gray-500 mt-1">{type.description}</div>
                                            </div>
                                            <button
                                                onClick={() => setNotifications(prev => ({
                                                    ...prev,
                                                    [type.id]: !prev[type.id as keyof typeof notifications]
                                                }))}
                                                className={`relative inline-flex h-6 w-11 items-center rounded-full ${notifications[type.id as keyof typeof notifications] ? 'bg-blue-600' : 'bg-gray-200'
                                                    }`}
                                            >
                                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${notifications[type.id as keyof typeof notifications] ? 'translate-x-6' : 'translate-x-1'
                                                    }`} />
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                {/* Notification Preferences */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-4">Tùy chỉnh Thông báo</h4>
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <div className="font-medium text-gray-900">Thông báo Cashback</div>
                                                <div className="text-sm text-gray-500">Khi có yêu cầu cashback mới</div>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <BellRing className="h-4 w-4 text-green-500" />
                                                <span className="text-sm text-gray-600">Email & Push</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <div className="font-medium text-gray-900">Thông báo Người dùng</div>
                                                <div className="text-sm text-gray-500">Khi có người dùng mới đăng ký</div>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <BellRing className="h-4 w-4 text-blue-500" />
                                                <span className="text-sm text-gray-600">Email</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <div className="font-medium text-gray-900">Cảnh báo Hệ thống</div>
                                                <div className="text-sm text-gray-500">Cảnh báo lỗi và sự cố</div>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <BellRing className="h-4 w-4 text-red-500" />
                                                <span className="text-sm text-gray-600">Tất cả</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Email Settings */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-4">Cài đặt Email</h4>
                                    <div className="space-y-3">
                                        <div className="flex items-center">
                                            <input
                                                type="text"
                                                defaultValue="admin@example.com"
                                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            />
                                            <button className="ml-2 inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                                                Xác thực
                                            </button>
                                        </div>
                                        <div className="flex items-center">
                                            <input
                                                type="text"
                                                placeholder="CC Email (tùy chọn)"
                                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* API Settings */}
                    {activeTab === 'api' && (
                        <div className="bg-white rounded-lg shadow">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h3 className="text-lg font-semibold text-gray-900">API & Webhooks</h3>
                            </div>
                            <div className="p-6 space-y-6">
                                {/* API Key Management */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-4">API Keys</h4>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                            <div>
                                                <div className="font-medium text-gray-900">Live API Key</div>
                                                <div className="text-sm text-gray-500 mt-1">Sử dụng cho môi trường production</div>
                                                <div className="mt-2">
                                                    <div className="flex items-center">
                                                        <code className="bg-gray-800 text-gray-100 px-3 py-1 rounded text-sm font-mono">
                                                            {showApiKey ? apiKey : 'sk_live_****************'}
                                                        </code>
                                                        <button
                                                            onClick={() => setShowApiKey(!showApiKey)}
                                                            className="ml-2 text-gray-500 hover:text-gray-700"
                                                        >
                                                            {showApiKey ? (
                                                                <EyeOff className="h-4 w-4" />
                                                            ) : (
                                                                <Eye className="h-4 w-4" />
                                                            )}
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex space-x-2">
                                                <button className="px-3 py-1 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50">
                                                    Sao chép
                                                </button>
                                                <button className="px-3 py-1 border border-red-300 text-red-700 rounded text-sm font-medium hover:bg-red-50">
                                                    Reset
                                                </button>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                            <div>
                                                <div className="font-medium text-gray-900">Test API Key</div>
                                                <div className="text-sm text-gray-500 mt-1">Sử dụng cho môi trường test</div>
                                                <div className="mt-2">
                                                    <code className="bg-gray-800 text-gray-100 px-3 py-1 rounded text-sm font-mono">
                                                        sk_test_****************
                                                    </code>
                                                </div>
                                            </div>
                                            <button className="px-3 py-1 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50">
                                                Sao chép
                                            </button>
                                        </div>
                                        <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                                            <Plus className="h-4 w-4 mr-2" />
                                            Tạo API Key mới
                                        </button>
                                    </div>
                                </div>

                                {/* API Documentation */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-4">Tài liệu API</h4>
                                    <div className="space-y-2">
                                        {apiEndpoints.map((endpoint, index) => (
                                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                                <div className="flex items-center space-x-4">
                                                    <span className={`px-2 py-1 rounded text-xs font-medium ${endpoint.method === 'GET' ? 'bg-green-100 text-green-800' :
                                                            endpoint.method === 'POST' ? 'bg-blue-100 text-blue-800' :
                                                                endpoint.method === 'PUT' ? 'bg-yellow-100 text-yellow-800' :
                                                                    'bg-red-100 text-red-800'
                                                        }`}>
                                                        {endpoint.method}
                                                    </span>
                                                    <code className="text-sm font-mono text-gray-700">{endpoint.endpoint}</code>
                                                </div>
                                                <span className="text-sm text-gray-500">{endpoint.description}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="w-full mt-4 py-2 px-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                                        Xem toàn bộ tài liệu
                                    </button>
                                </div>

                                {/* Webhooks */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-4">Webhooks</h4>
                                    <div className="space-y-3">
                                        <div className="p-4 border border-gray-200 rounded-lg">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <div className="font-medium text-gray-900">https://webhook.example.com/callback</div>
                                                    <div className="text-sm text-gray-500 mt-1">Nhận sự kiện cashback thành công</div>
                                                </div>
                                                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                                                    Active
                                                </span>
                                            </div>
                                            <div className="text-sm text-gray-600">
                                                Sự kiện: cashback.approved, cashback.rejected
                                            </div>
                                        </div>
                                        <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                                            <Plus className="h-4 w-4 mr-2" />
                                            Thêm Webhook
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Billing Settings */}
                    {activeTab === 'billing' && (
                        <div className="bg-white rounded-lg shadow">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h3 className="text-lg font-semibold text-gray-900">Thanh toán & Hóa đơn</h3>
                            </div>
                            <div className="p-6 space-y-6">
                                {/* Current Plan */}
                                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="text-xl font-bold">Gói Business Pro</h4>
                                            <p className="text-blue-100 mt-1">Đầy đủ tính năng • Hỗ trợ 24/7</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-2xl font-bold">₫2,490,000</div>
                                            <div className="text-blue-100">/tháng</div>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-center justify-between">
                                        <div className="text-sm">
                                            <div className="flex items-center">
                                                <CheckCircle className="h-4 w-4 mr-2" />
                                                <span>Hết hạn: 15/11/2023</span>
                                            </div>
                                        </div>
                                        <button className="px-4 py-2 bg-white text-blue-600 rounded-md font-medium hover:bg-blue-50">
                                            Nâng cấp gói
                                        </button>
                                    </div>
                                </div>

                                {/* Billing History */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-4">Lịch sử Thanh toán</h4>
                                    <div className="space-y-3">
                                        {[1, 2, 3].map((item) => (
                                            <div key={item} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                                                <div>
                                                    <div className="font-medium text-gray-900">Hóa đơn #{123456 + item}</div>
                                                    <div className="text-sm text-gray-500">Thanh toán hàng tháng</div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="font-medium text-gray-900">₫2,490,000</div>
                                                    <div className="text-sm text-gray-500">15/10/2023</div>
                                                </div>
                                                <button className="text-blue-600 hover:text-blue-800">
                                                    <Download className="h-4 w-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Payment Method */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-4">Phương thức Thanh toán</h4>
                                    <div className="p-4 border border-gray-200 rounded-lg">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <div className="h-10 w-16 bg-blue-100 rounded flex items-center justify-center mr-3">
                                                    <CreditCard className="h-6 w-6 text-blue-600" />
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">Visa **** 4242</div>
                                                    <div className="text-sm text-gray-500">Hết hạn: 12/25</div>
                                                </div>
                                            </div>
                                            <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                                                Xóa
                                            </button>
                                        </div>
                                    </div>
                                    <button className="w-full mt-4 py-2 px-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                                        Thêm phương thức thanh toán
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Save Changes Bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                        Bạn có thay đổi chưa được lưu
                    </div>
                    <div className="flex space-x-2">
                        <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                            Hủy
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">
                            <Save className="h-4 w-4 inline mr-2" />
                            Lưu thay đổi
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;