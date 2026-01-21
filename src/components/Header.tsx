import React, { useState, useEffect } from 'react';
import { Bell, Search, Menu, Sun, Moon, ChevronDown, User, Settings, LogOut } from 'lucide-react';

interface HeaderProps {
    onMenuClick: () => void;
    sidebarCollapsed?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, sidebarCollapsed = false }) => {
    const [darkMode, setDarkMode] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [headerPadding, setHeaderPadding] = useState('lg:pl-64');

    // Cập nhật padding dựa trên trạng thái sidebar
    useEffect(() => {
        if (sidebarCollapsed) {
            setHeaderPadding('lg:pl-20');
        } else {
            setHeaderPadding('lg:pl-64');
        }
    }, [sidebarCollapsed]);

    const notifications = [
        { id: 1, message: 'Người dùng mới đã đăng ký', time: '2 phút trước', type: 'user' },
        { id: 2, message: 'Yêu cầu cashback đang chờ', time: '10 phút trước', type: 'cashback' },
        { id: 3, message: 'Quà tặng sắp hết hàng', time: '1 giờ trước', type: 'gift' },
        { id: 4, message: 'Thanh toán thành công', time: '2 giờ trước', type: 'payment' },
    ];

    const userMenuItems = [
        { label: 'Hồ sơ', icon: User },
        { label: 'Cài đặt', icon: Settings },
        { label: 'Đăng xuất', icon: LogOut },
    ];

    // Lấy tên user từ localStorage hoặc context
    const userName = localStorage.getItem('admin_user')
        ? JSON.parse(localStorage.getItem('admin_user')!).name
        : 'Admin';

    const userInitial = userName.charAt(0).toUpperCase();

    return (
        <header className="sticky top-0 z-30 border-b border-gray-200 bg-white transition-all duration-300">
            <div className={`flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ${headerPadding}`}>
                {/* Left section */}
                <div className="flex items-center">
                    {/* Mobile menu button */}
                    <button
                        onClick={onMenuClick}
                        className="lg:hidden p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100 mr-2"
                    >
                        <Menu className="h-6 w-6" />
                    </button>

                    {/* Search bar - chỉ hiển thị đầy đủ trên desktop */}
                    <div className="hidden lg:block flex-1 max-w-lg">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="search"
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all duration-200"
                                placeholder="Tìm kiếm người dùng, đơn hàng..."
                            />
                        </div>
                    </div>

                    {/* Mobile search button */}
                    <button className="lg:hidden p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100 ml-2">
                        <Search className="h-5 w-5" />
                    </button>
                </div>

                {/* Right section */}
                <div className="flex items-center space-x-2 sm:space-x-4">
                    {/* Theme toggle */}
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 transition-colors duration-200"
                        title={darkMode ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
                    >
                        {darkMode ? (
                            <Sun className="h-5 w-5" />
                        ) : (
                            <Moon className="h-5 w-5" />
                        )}
                    </button>

                    {/* Notifications */}
                    <div className="relative">
                        <button
                            onClick={() => {
                                setShowNotifications(!showNotifications);
                                setShowUserMenu(false);
                            }}
                            className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 relative transition-colors duration-200"
                            title="Thông báo"
                        >
                            <Bell className="h-5 w-5" />
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white font-medium">
                                {notifications.length}
                            </span>
                        </button>

                        {/* Notifications dropdown */}
                        {showNotifications && (
                            <>
                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setShowNotifications(false)}
                                />
                                <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                                    <div className="py-1">
                                        <div className="px-4 py-3 border-b border-gray-100 flex justify-between items-center">
                                            <p className="text-sm font-medium text-gray-900">Thông báo</p>
                                            <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                                                Đánh dấu đã đọc tất cả
                                            </button>
                                        </div>
                                        {notifications.map((notification) => (
                                            <div
                                                key={notification.id}
                                                className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 flex items-start"
                                            >
                                                <div className={`h-2 w-2 rounded-full mt-2 flex-shrink-0 ${notification.type === 'user' ? 'bg-blue-500' :
                                                        notification.type === 'cashback' ? 'bg-green-500' :
                                                            notification.type === 'gift' ? 'bg-purple-500' : 'bg-orange-500'
                                                    }`} />
                                                <div className="ml-3 flex-1">
                                                    <p className="text-sm text-gray-900">{notification.message}</p>
                                                    <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                                                </div>
                                            </div>
                                        ))}
                                        <div className="px-4 py-3 border-t border-gray-100">
                                            <button className="w-full text-center text-sm text-blue-600 hover:text-blue-800 font-medium">
                                                Xem tất cả thông báo
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* User profile */}
                    <div className="relative">
                        <button
                            onClick={() => {
                                setShowUserMenu(!showUserMenu);
                                setShowNotifications(false);
                            }}
                            className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
                        >
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                                <span className="text-sm font-medium text-white">{userInitial}</span>
                            </div>
                            <div className="hidden lg:block text-left">
                                <p className="text-sm font-medium text-gray-700">{userName}</p>
                                <p className="text-xs text-gray-500">Quản trị viên</p>
                            </div>
                            <ChevronDown className="hidden lg:block h-4 w-4 text-gray-400" />
                        </button>

                        {/* User menu dropdown */}
                        {showUserMenu && (
                            <>
                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setShowUserMenu(false)}
                                />
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                                    <div className="py-1">
                                        <div className="px-4 py-2 border-b border-gray-100">
                                            <p className="text-sm font-medium text-gray-900">{userName}</p>
                                            <p className="text-xs text-gray-500 truncate">
                                                {JSON.parse(localStorage.getItem('admin_user') || '{}').email || 'admin@example.com'}
                                            </p>
                                        </div>
                                        {userMenuItems.map((item, index) => (
                                            <button
                                                key={index}
                                                className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                                                onClick={() => {
                                                    setShowUserMenu(false);
                                                    if (item.label === 'Đăng xuất') {
                                                        localStorage.removeItem('admin_user');
                                                        window.location.href = '/login';
                                                    }
                                                }}
                                            >
                                                <item.icon className="h-4 w-4 mr-3 text-gray-400" />
                                                {item.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Settings button - chỉ hiển thị khi sidebar thu gọn */}
                    {sidebarCollapsed && (
                        <button
                            className="hidden lg:block p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
                            title="Cài đặt nhanh"
                        >
                            <Settings className="h-5 w-5" />
                        </button>
                    )}
                </div>
            </div>

            {/* Mobile search bar - hiển thị khi click search trên mobile */}
            <div className="lg:hidden border-t border-gray-100 px-4 py-3 bg-gray-50">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="search"
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="Tìm kiếm..."
                    />
                </div>
            </div>
        </header>
    );
};

export default Header;