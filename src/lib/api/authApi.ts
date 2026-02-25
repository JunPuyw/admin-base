// lib/api/authApi.ts
import apiFetch from './client';

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    message: string;
    token: string;
    user: {
        id: number;
        name: string;
        email: string;
        avatar?: string;
        role: string;
        created_at?: string;
        updated_at?: string;
        permissions?: string[];
        email_verified_at?: string;
    };
    refresh_token?: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export interface RefreshTokenResponse {
    success: boolean;
    data?: {
        token: string;
        refresh_token?: string;
        token_type: string;
        expires_in: number;
    };
}

export interface GoogleAuthResponse {
    success: boolean;
    message: string;
    data?: {
        url: string;
    };
}

class AuthApi {
    // Đăng nhập với email/password
    login(data: LoginRequest) {
        return apiFetch<LoginResponse>('/auth/login', {
            method: 'POST',
            body: JSON.stringify(data),
            skipAuth: true,
        });
    }

    // Đăng ký tài khoản mới
    register(data: RegisterRequest) {
        return apiFetch<LoginResponse>('/auth/register', {
            method: 'POST',
            body: JSON.stringify(data),
            skipAuth: true,
        });
    }

    // Lấy Google OAuth URL
    getGoogleAuthUrl() {
        return apiFetch<GoogleAuthResponse>('/auth/google/url', {
            skipAuth: true,
        });
    }

    // Google OAuth callback
    googleCallback(code: string) {
        return apiFetch<LoginResponse>('/auth/google/callback', {
            method: 'GET',
            params: { code },
            skipAuth: true,
        });
    }

    // Lấy thông tin user hiện tại
    getCurrentUser() {
        return apiFetch<{
            success: boolean;
            data: {
                id: number;
                name: string;
                email: string;
                avatar?: string;
                role: string;
                created_at: string;
                updated_at: string;
            };
        }>('/auth/me');
    }

    // Đăng xuất
    logout() {
        return apiFetch<{ success: boolean; message: string }>('/auth/logout', {
            method: 'POST',
        }).finally(() => {
            // Luôn xóa token local dù API có thành công hay không
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            localStorage.removeItem('user');
        });
    }

    // Refresh token (có thể dùng cho manual refresh)
    refreshToken() {
        const refreshToken = localStorage.getItem('refresh_token');

        if (!refreshToken) {
            return Promise.reject(new Error('No refresh token available'));
        }

        return apiFetch<RefreshTokenResponse>('/auth/refresh', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${refreshToken}`,
                'Content-Type': 'application/json',
            },
            skipAuth: true, // Không dùng access token
        });
    }

    // Quên mật khẩu
    forgotPassword(email: string) {
        return apiFetch<{ success: boolean; message: string }>('/auth/forgot-password', {
            method: 'POST',
            body: JSON.stringify({ email }),
            skipAuth: true,
        });
    }

    // Reset mật khẩu
    resetPassword(data: {
        token: string;
        email: string;
        password: string;
        password_confirmation: string;
    }) {
        return apiFetch<{ success: boolean; message: string }>('/auth/reset-password', {
            method: 'POST',
            body: JSON.stringify(data),
            skipAuth: true,
        });
    }

    // Đổi mật khẩu
    changePassword(data: {
        current_password: string;
        new_password: string;
        new_password_confirmation: string;
    }) {
        return apiFetch<{ success: boolean; message: string }>('/auth/change-password', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    // Cập nhật profile
    updateProfile(data: {
        name?: string;
        email?: string;
        avatar?: File;
    }) {
        let body: FormData | string;
        let headers: Record<string, string> = {};

        if (data.avatar) {
            const formData = new FormData();
            if (data.name) formData.append('name', data.name);
            if (data.email) formData.append('email', data.email);
            formData.append('avatar', data.avatar);
            body = formData;
            // Không cần set Content-Type cho FormData, browser sẽ tự động set với boundary
        } else {
            body = JSON.stringify(data);
            headers['Content-Type'] = 'application/json';
        }

        return apiFetch<{
            success: boolean;
            message: string;
            data: any;
        }>('/auth/profile', {
            method: 'PUT',
            headers,
            body,
        });
    }

    // Kiểm tra token có hợp lệ không
    validateToken() {
        return apiFetch<{ success: boolean; valid: boolean }>('/auth/validate');
    }
}

export default new AuthApi();