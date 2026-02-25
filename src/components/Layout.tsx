import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
        const saved = localStorage.getItem('sidebarCollapsed');
        return saved ? JSON.parse(saved) : false;
    });

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Mobile sidebar */}
            <div
                className={`fixed inset-y-0 left-0 z-50 transform lg:hidden transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <Sidebar onClose={() => setSidebarOpen(false)} collapsed={false} />
            </div>

            {/* Desktop sidebar */}
            <div className={`hidden lg:fixed lg:inset-y-0 lg:flex lg:z-40 transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-64'}`}>
                <Sidebar collapsed={sidebarCollapsed} onCollapseChange={setSidebarCollapsed} />
            </div>

            {/* Main wrapper */}
            <div
                className={`flex flex-col flex-1 transition-all duration-300 ${sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
                    }`}
            >
                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                    sidebarCollapsed={sidebarCollapsed}
                />

                {/* Content */}
                <main className="flex-1 py-6">
                    <div className="w-full mx-auto px-4 sm:px-6 md:px-8">
                        {children}
                    </div>
                </main>

                {/* Footer – KHÔNG fixed */}
                <footer className="bg-white py-4 text-center text-sm text-gray-600 ">
                    <p className="flex justify-center items-center gap-1 flex-wrap">
                        <span>© 2026</span>
                        <span>Được thực hiện bởi </span>
                        <a
                            href="https://www.facebook.com/duong.bt.2507"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold hover:text-pink-500 transition"
                        >
                            Jun Puy
                        </a>

                        <span className="text-red-500">♥</span>
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default Layout;
