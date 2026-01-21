import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    DollarSign,
    Gift,
    ShoppingBag,
    Settings,
    LogOut,
    X,
    BarChart3,
    ChevronLeft,
    ChevronRight,
    Home,
    ListTodo,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface SidebarProps {
    onClose?: () => void;
    onCollapseChange?: (collapsed: boolean) => void;
}


const Sidebar: React.FC<SidebarProps> = ({ onClose, onCollapseChange }) => {
    const { user, logout } = useAuth();
    const [collapsed, setCollapsed] = useState(() => {
        const saved = localStorage.getItem('sidebarCollapsed');
        return saved ? JSON.parse(saved) : false;
    });
    const handleToggleCollapse = () => {
        const newCollapsed = !collapsed;
        setCollapsed(newCollapsed);
        localStorage.setItem('sidebarCollapsed', JSON.stringify(newCollapsed));

        if (onCollapseChange) {
            onCollapseChange(newCollapsed);
        }
    };

    const menuItems = [
        { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/users', label: 'Người dùng', icon: Users },
        { path: '/cashback', label: 'Cashback', icon: DollarSign },
        { path: '/gifts', label: 'Quà tặng', icon: Gift },
        { path: '/tasks', label: 'Nhiệm vụ', icon: ListTodo },
        { path: '/platforms', label: 'Nền tảng', icon: ShoppingBag },
        { path: '/analytics', label: 'Phân tích', icon: BarChart3 },
        { path: '/settings', label: 'Cài đặt', icon: Settings },
    ];

    return (
        <div
            className={`flex h-full flex-col border-r border-gray-200 bg-white transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'
                }`}
        >
            {/* Mobile close button */}
            <div className="lg:hidden p-4 border-b border-gray-200">
                <button
                    onClick={onClose}
                    className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
                >
                    <X className="h-5 w-5" />
                </button>
            </div>

            {/* Logo and Toggle */}
            <div className="flex h-16 items-center px-4 border-b border-gray-200">
                <div className="flex items-center justify-between w-full">
                    {!collapsed && (
                        <h1 className="text-xl font-bold text-blue-600 whitespace-nowrap">CMS</h1>
                    )}
                    {collapsed && (
                        <div className="w-8 h-8 flex items-center justify-center mx-auto">
                            <Home className="h-6 w-6 text-blue-600" />
                        </div>
                    )}

                    {/* Toggle button - only show on desktop */}
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="hidden lg:block p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
                        title={collapsed ? "Mở rộng" : "Thu gọn"}
                    >
                        {collapsed ? (
                            <ChevronRight className="h-5 w-5" />
                        ) : (
                            <ChevronLeft className="h-5 w-5" />
                        )}
                    </button>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 px-3 py-6">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `group flex items-center rounded-lg px-3 py-3 text-sm font-medium transition-colors ${isActive
                                ? 'bg-blue-50 text-blue-600'
                                : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                            }`
                        }
                        title={collapsed ? item.label : ''}
                    >
                        <item.icon className={`h-5 w-5 flex-shrink-0 ${collapsed ? 'mx-auto' : 'mr-3'}`} />
                        {!collapsed && (
                            <span className="whitespace-nowrap">{item.label}</span>
                        )}
                        {collapsed && (
                            <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap">
                                {item.label}
                            </div>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* User profile */}
            <div className="border-t border-gray-200 p-4">
                <div className="flex items-center">
                    <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-medium text-blue-600">
                            {user?.name?.charAt(0).toUpperCase()}
                        </span>
                    </div>

                    {!collapsed && (
                        <div className="ml-3 min-w-0 flex-1">
                            <p className="text-sm font-medium text-gray-700 truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                        </div>
                    )}

                    <button
                        onClick={logout}
                        className={`p-1.5 text-gray-400 hover:text-gray-500 rounded-md hover:bg-gray-100 ${collapsed ? 'mx-auto' : 'ml-2'
                            }`}
                        title="Đăng xuất"
                    >
                        <LogOut className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;