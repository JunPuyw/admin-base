// contexts/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import authApi, { type LoginRequest, type RegisterRequest } from '../lib/api/authApi';

// ==================== TYPES & INTERFACES ====================
export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    role: string;
    permissions?: string[];
    email_verified_at?: string;
    created_at: string;
    updated_at: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
    remember?: boolean;
}

export interface RegisterData {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export interface UpdateProfileData {
    name?: string;
    email?: string;
    avatar?: File;
    phone?: string;
    address?: string;
}

export interface ChangePasswordData {
    current_password: string;
    new_password: string;
    new_password_confirmation: string;
}

export interface AuthContextType {
    user: User | null;
    access_token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    isAdmin: boolean;

    login: (credentials: LoginCredentials) => Promise<void>;
    loginWithGoogle: () => Promise<void>;
    register: (data: RegisterData) => Promise<void>;
    logout: () => Promise<void>;
    forgotPassword: (email: string) => Promise<{ success: boolean; message: string }>;
    resetPassword: (data: { token: string; email: string; password: string; password_confirmation: string }) => Promise<void>;

    getUser: () => Promise<void>;
    updateProfile: (data: UpdateProfileData) => Promise<void>;
    changePassword: (data: ChangePasswordData) => Promise<void>;

    refreshToken: () => Promise<string | null>;
    clearAuthData: () => void;

    hasPermission: (permission: string) => boolean;
    hasAnyPermission: (permissions: string[]) => boolean;
    hasAllPermissions: (permissions: string[]) => boolean;
    hasRole: (role: string) => boolean;

    updateUser: (user: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const navigate = useNavigate();

    const [user, setUser] = useState<User | null>(() => {
        const storedUser = localStorage.getItem('user');
        return storedUser ? JSON.parse(storedUser) : null;
    });

    const [token, setToken] = useState<string | null>(() =>
        localStorage.getItem('access_token')
    );

    const [refreshTokenState, setRefreshTokenState] = useState<string | null>(() =>
        localStorage.getItem('refresh_token')
    );

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

    const isAuthenticated = Boolean(token && user);
    const isAdmin = user?.role === 'admin' || user?.role === 'super_admin';

    useEffect(() => {
        // Chỉ lấy dữ liệu từ localStorage, KHÔNG gọi API
        const initializeAuth = () => {
            const storedToken = localStorage.getItem('access_token');
            const storedUser = localStorage.getItem('user');

            if (storedToken && storedUser) {
                try {
                    const userData = JSON.parse(storedUser);
                    setUser(userData);
                    setToken(storedToken);

                    const storedRefreshToken = localStorage.getItem('refresh_token');
                    if (storedRefreshToken) {
                        setRefreshTokenState(storedRefreshToken);
                    }

                    console.log('Auth initialized from localStorage');
                } catch (error) {
                    console.error('Failed to parse user data from storage:', error);
                    clearAuthData();
                }
            }
        };

        initializeAuth();
        setIsLoading(false); // Set ngay là false, không chờ API
    }, []);

    useEffect(() => {
        const setupAutoRefresh = () => {
            const checkTokenExpiry = async () => {
                if (!token || isRefreshing) return;

                try {
                    const payload = JSON.parse(atob(token.split('.')[1]));
                    const expiryTime = payload.exp * 1000;
                    const currentTime = Date.now();
                    const timeUntilExpiry = expiryTime - currentTime;

                    if (timeUntilExpiry < 5 * 60 * 1000 && timeUntilExpiry > 0) {
                        console.log('Token expiring soon, refreshing...');
                        await refreshTokenSilently();
                    }
                } catch (error) {
                    console.error('Error checking token expiry:', error);
                }
            };

            const interval = setInterval(checkTokenExpiry, 60 * 1000);
            return () => clearInterval(interval);
        };

        if (token) {
            const cleanup = setupAutoRefresh();
            return cleanup;
        }
    }, [token, isRefreshing]);

    const refreshUserData = async (force: boolean = false): Promise<void> => {
        if (!token) return;

        // Nếu không force và đang không có lỗi, có thể bỏ qua
        if (!force && user && Date.now() - new Date(user.updated_at).getTime() < 5 * 60 * 1000) {
            return; // Data còn mới (5 phút), không cần refresh
        }

        await getUser();
    };
    // ==================== FIXED LOGIN METHOD ====================
    const login = async (credentials: LoginCredentials): Promise<void> => {
        try {
            setIsLoading(true);

            const response = await authApi.login({
                email: credentials.email,
                password: credentials.password
            });

            console.log('Login response:', response); // Debug log

            // FIX: Kiểm tra dựa trên cấu trúc response thực tế từ API
            // API trả về: { message: '...', token: '...', user: {...} }
            if (response && response.token && response.user) {
                // Store tokens
                setToken(response.token);


                if (response.token) {
                    setRefreshTokenState(response.token);
                    localStorage.setItem('token', response.token);
                }

                // Transform API response to User type
                const userData: User = {
                    id: response.user.id,
                    name: response.user.name,
                    email: response.user.email,
                    avatar: response.user.avatar,
                    role: response.user.role,
                    created_at: response.user.created_at || new Date().toISOString(),
                    updated_at: response.user.updated_at || new Date().toISOString(),
                    permissions: response.user.permissions || [],
                    email_verified_at: response.user.email_verified_at
                };

                // Store user
                setUser(userData);

                // Update localStorage
                localStorage.setItem('access_token', response.token);
                localStorage.setItem('user', JSON.stringify(userData));

                // Remember me functionality
                if (credentials.remember) {
                    localStorage.setItem('remember_me', 'true');
                } else {
                    localStorage.removeItem('remember_me');
                }

                console.log('Login successful - user stored');
                return; // Return sớm khi thành công
            } else {
                // Nếu response không có token hoặc user
                throw new Error(response?.message || 'Đăng nhập thất bại');
            }
        } catch (error: any) {
            console.error('Login error details:', error);
            console.error('Error object:', {
                message: error.message,
                status: error.status,
                response: error.response
            });

            // Clear any invalid tokens
            clearAuthData();

            // Xử lý các loại lỗi khác nhau
            let errorMessage = 'Đăng nhập thất bại. Vui lòng thử lại.';

            if (error.status === 401) {
                errorMessage = 'Email hoặc mật khẩu không đúng';
            } else if (error.status === 422) {
                errorMessage = 'Dữ liệu không hợp lệ';
            } else if (error.message && !error.message.includes('Login successful')) {
                errorMessage = error.message;
            }

            throw new Error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const loginWithGoogle = async (): Promise<void> => {
        try {
            const response = await authApi.getGoogleAuthUrl();

            if (response.success && response.data?.url) {
                window.location.href = response.data.url;
            } else {
                throw new Error('Không thể lấy Google OAuth URL');
            }
        } catch (error: any) {
            console.error('Google login error:', error);
            throw error;
        }
    };

    const register = async (data: RegisterData): Promise<void> => {
        try {
            setIsLoading(true);

            const response = await authApi.register(data);

            console.log('Register response:', response); // Debug log

            // FIX: Kiểm tra dựa trên cấu trúc response thực tế từ API
            if (response && response.token && response.user) {
                // Store tokens
                setToken(response.token);
                if (response.refresh_token) {
                    setRefreshTokenState(response.refresh_token);
                    localStorage.setItem('refresh_token', response.refresh_token);
                }

                // Transform API response to User type
                const userData: User = {
                    id: response.user.id,
                    name: response.user.name,
                    email: response.user.email,
                    avatar: response.user.avatar,
                    role: response.user.role,
                    created_at: response.user.created_at || new Date().toISOString(),
                    updated_at: response.user.updated_at || new Date().toISOString(),
                    permissions: response.user.permissions || [],
                    email_verified_at: response.user.email_verified_at
                };

                // Store user
                setUser(userData);

                // Update localStorage
                localStorage.setItem('access_token', response.token);
                localStorage.setItem('user', JSON.stringify(userData));

                console.log('Registration successful');
            } else {
                throw new Error(response?.message || 'Đăng ký thất bại');
            }
        } catch (error: any) {
            console.error('Register error:', error);

            if (error.validationErrors) {
                const errors = Object.values(error.validationErrors).flat().join(', ');
                throw new Error(`Lỗi xác thực: ${errors}`);
            } else if (error.message) {
                throw error;
            } else {
                throw new Error('Đăng ký thất bại. Vui lòng thử lại.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async (): Promise<void> => {
        try {
            if (token) {
                await authApi.logout();
            }
        } catch (error) {
            console.error('Logout API error:', error);
        } finally {
            clearAuthData();
            navigate('/login');
            console.log('Logged out successfully');
        }
    };

    const forgotPassword = async (email: string): Promise<{ success: boolean; message: string }> => {
        try {
            const response = await authApi.forgotPassword(email);
            return {
                success: response.success,
                message: response.message || 'Yêu cầu đặt lại mật khẩu đã được gửi'
            };
        } catch (error: any) {
            console.error('Forgot password error:', error);
            return {
                success: false,
                message: error.message || 'Không thể gửi yêu cầu đặt lại mật khẩu'
            };
        }
    };

    const resetPassword = async (data: { token: string; email: string; password: string; password_confirmation: string }): Promise<void> => {
        try {
            const response = await authApi.resetPassword(data);

            if (!response.success) {
                throw new Error(response.message || 'Đặt lại mật khẩu thất bại');
            }
        } catch (error: any) {
            console.error('Reset password error:', error);

            if (error.validationErrors) {
                const errors = Object.values(error.validationErrors).flat().join(', ');
                throw new Error(`Lỗi xác thực: ${errors}`);
            } else if (error.message) {
                throw error;
            } else {
                throw new Error('Đặt lại mật khẩu thất bại');
            }
        }
    };

    const getUser = async (): Promise<void> => {
        if (!token) {
            clearAuthData();
            return;
        }

        setIsLoading(true);

        try {
            const response = await authApi.getCurrentUser();

            if (response.success && response.data) {
                setUser(response.data);
                localStorage.setItem('user', JSON.stringify(response.data));
                console.log('User data fetched from API');
            } else {
                console.warn('Failed to get user data from API, keeping stored data');
                // KHÔNG clear auth, giữ data từ localStorage
            }
        } catch (error: any) {
            console.error('Get user error:', error);

            // CHỈ clear auth nếu lỗi 401 (Unauthorized)
            if (error.status === 401 && refreshTokenState) {
                try {
                    await refreshTokenSilently();
                    await getUser();
                    return;
                } catch (refreshError) {
                    console.error('Token refresh failed:', refreshError);
                    // Giữ data hiện tại, không clear
                }
            } else {
                // Lỗi khác (404, 500, network) - KHÔNG clear auth
                console.warn('API error, but keeping stored auth data');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const updateProfile = async (data: UpdateProfileData): Promise<void> => {
        try {
            const response = await authApi.updateProfile(data);

            if (response.success && response.data) {
                if (user) {
                    const updatedUser = {
                        ...user,
                        ...(data.name && { name: data.name }),
                        ...(data.email && { email: data.email }),
                        ...(data.phone && { phone: data.phone }),
                        ...(data.address && { address: data.address }),
                    };

                    setUser(updatedUser);
                    localStorage.setItem('user', JSON.stringify(updatedUser));
                }
            } else {
                throw new Error(response.message || 'Cập nhật thất bại');
            }
        } catch (error: any) {
            console.error('Update profile error:', error);

            if (error.validationErrors) {
                const errors = Object.values(error.validationErrors).flat().join(', ');
                throw new Error(`Lỗi xác thực: ${errors}`);
            } else if (error.message) {
                throw error;
            } else {
                throw new Error('Cập nhật thất bại. Vui lòng thử lại.');
            }
        }
    };

    const changePassword = async (data: ChangePasswordData): Promise<void> => {
        try {
            const response = await authApi.changePassword(data);

            if (!response.success) {
                throw new Error(response.message || 'Đổi mật khẩu thất bại');
            }
        } catch (error: any) {
            console.error('Change password error:', error);

            if (error.validationErrors) {
                const errors = Object.values(error.validationErrors).flat().join(', ');
                throw new Error(`Lỗi xác thực: ${errors}`);
            } else if (error.message) {
                throw error;
            } else {
                throw new Error('Đổi mật khẩu thất bại');
            }
        }
    };

    const refreshToken = async (): Promise<string | null> => {
        if (!refreshTokenState) {
            clearAuthData();
            return null;
        }

        setIsRefreshing(true);

        try {
            const response = await authApi.refreshToken();

            if (response.success && response.data?.token) {
                const newToken = response.data.token;
                const newRefreshToken = response.data.refresh_token || refreshTokenState;

                setToken(newToken);
                setRefreshTokenState(newRefreshToken);

                localStorage.setItem('access_token', newToken);
                localStorage.setItem('refresh_token', newRefreshToken);

                console.log('Token refreshed successfully');
                return newToken;
            } else {
                throw new Error('Refresh token failed');
            }
        } catch (error: any) {
            console.error('Refresh token error:', error);

            clearAuthData();

            if (window.location.pathname !== '/login') {
                navigate('/login', {
                    state: {
                        message: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.',
                        from: window.location.pathname
                    }
                });
            }

            return null;
        } finally {
            setIsRefreshing(false);
        }
    };

    const refreshTokenSilently = async (): Promise<void> => {
        if (isRefreshing || !refreshTokenState) return;

        setIsRefreshing(true);

        try {
            const refreshTokenValue = localStorage.getItem('refresh_token');

            if (!refreshTokenValue) {
                throw new Error('No refresh token available');
            }

            const response = await fetch(
                `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'}/auth/refresh`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${refreshTokenValue}`,
                    },
                }
            );

            if (response.ok) {
                const data = await response.json();
                if (data.success && data.data?.token) {
                    const newToken = data.data.token;
                    const newRefreshToken = data.data.refresh_token || refreshTokenValue;

                    setToken(newToken);
                    setRefreshTokenState(newRefreshToken);

                    localStorage.setItem('access_token', newToken);
                    localStorage.setItem('refresh_token', newRefreshToken);

                    console.log('Token refreshed silently');
                }
            }
        } catch (error) {
            console.error('Silent token refresh failed:', error);
        } finally {
            setIsRefreshing(false);
        }
    };

    const clearAuthData = (): void => {
        setUser(null);
        setToken(null);
        setRefreshTokenState(null);

        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
        localStorage.removeItem('remember_me');

        sessionStorage.removeItem('access_token');
        sessionStorage.removeItem('user');
    };

    const hasPermission = (permission: string): boolean => {
        if (!user) return false;
        if (isAdmin) return true;
        return user.permissions?.includes(permission) || false;
    };

    const hasAnyPermission = (permissions: string[]): boolean => {
        if (!user) return false;
        if (isAdmin) return true;
        return permissions.some(permission =>
            user.permissions?.includes(permission)
        ) || false;
    };

    const hasAllPermissions = (permissions: string[]): boolean => {
        if (!user) return false;
        if (isAdmin) return true;
        return permissions.every(permission =>
            user.permissions?.includes(permission)
        ) || false;
    };

    const hasRole = (role: string): boolean => {
        if (!user) return false;
        return user.role === role;
    };

    const updateUser = (updatedUser: Partial<User>): void => {
        if (user) {
            const newUser = { ...user, ...updatedUser };
            setUser(newUser);
            localStorage.setItem('user', JSON.stringify(newUser));
        }
    };

    const contextValue: AuthContextType = {
        user,
        access_token: token,
        isAuthenticated,
        isLoading: isLoading || isRefreshing,
        isAdmin,

        login,
        loginWithGoogle,
        register,
        logout,
        forgotPassword,
        resetPassword,

        getUser,
        refreshUserData,
        updateProfile,
        changePassword,

        refreshToken,
        clearAuthData,

        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
        hasRole,

        updateUser,
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useProtectedRoute = (requiredRole?: string, requiredPermissions?: string | string[]) => {
    const auth = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!auth.isLoading) {
            // Chỉ check bằng token và user từ localStorage
            if (!auth.isAuthenticated) {
                // Có thể thử refresh token trước khi redirect
                if (localStorage.getItem('refresh_token')) {
                    auth.refreshToken().then(success => {
                        if (!success) {
                            navigate('/login', {
                                state: {
                                    message: 'Vui lòng đăng nhập để tiếp tục',
                                    from: window.location.pathname
                                }
                            });
                        }
                    });
                } else {
                    navigate('/login', {
                        state: {
                            message: 'Vui lòng đăng nhập để tiếp tục',
                            from: window.location.pathname
                        }
                    });
                }
                return;
            }

            if (requiredRole && !auth.hasRole(requiredRole)) {
                navigate('/unauthorized', {
                    state: {
                        message: 'Bạn không có quyền truy cập trang này',
                        requiredRole
                    }
                });
                return;
            }

            if (requiredPermissions) {
                const permissions = Array.isArray(requiredPermissions)
                    ? requiredPermissions
                    : [requiredPermissions];

                if (!auth.hasAllPermissions(permissions)) {
                    navigate('/unauthorized', {
                        state: {
                            message: 'Bạn không có đủ quyền để truy cập',
                            requiredPermissions: permissions
                        }
                    });
                    return;
                }
            }
        }
    }, [auth, requiredRole, requiredPermissions, navigate]);

    return auth;
};

export default AuthContext;