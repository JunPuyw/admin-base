// lib/api/client.ts
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

type FetchOptions = RequestInit & {
    params?: Record<string, any>;
    skipAuth?: boolean;
};

// Helper build query string
const buildQuery = (params?: Record<string, any>) => {
    if (!params) return '';

    const filteredParams: Record<string, string> = {};

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
            filteredParams[key] = String(value);
        }
    });

    if (Object.keys(filteredParams).length === 0) return '';

    const query = new URLSearchParams(filteredParams);
    return `?${query.toString()}`;
};

// Hàm gửi request thực tế - ĐÃ SỬA
const makeRequest = async <T = any>(
    url: string,
    options: FetchOptions,
    token?: string | null
): Promise<T> => {
    const isFormData = options.body instanceof FormData;
    const isURLSearchParams = options.body instanceof URLSearchParams;

    const headers: HeadersInit = new Headers();

    // Thêm các header mặc định
    headers.set('Accept', 'application/json');

    // Chỉ thêm Content-Type nếu không phải FormData hoặc URLSearchParams
    if (!isFormData && !isURLSearchParams && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
    }

    // Thêm token nếu có - QUAN TRỌNG: Luôn dùng token từ param hoặc localStorage
    const authToken = token || localStorage.getItem('access_token');
    if (authToken && !options.skipAuth) {
        headers.set('Authorization', `Bearer ${authToken}`);
    }

    // Thêm header từ options
    if (options.headers) {
        const incomingHeaders = new Headers(options.headers);
        incomingHeaders.forEach((value, key) => {
            headers.set(key, value);
        });
    }

    // Xử lý body
    let finalBody = options.body;
    if (options.body && typeof options.body === 'object' && !isFormData && !isURLSearchParams) {
        finalBody = JSON.stringify(options.body);
    }

    console.log('API Request:', {
        url,
        method: options.method || 'GET',
        hasToken: !!authToken,
    });

    const response = await fetch(url, {
        ...options,
        headers,
        body: finalBody,
    });

    console.log('API Response:', {
        url,
        status: response.status,
        ok: response.ok,
    });

    // Xử lý response
    const contentType = response.headers.get('content-type');
    let data: any = null;

    if (contentType && contentType.includes('application/json')) {
        data = await response.json();
    } else if (response.status !== 204) {
        data = await response.text();
    }

    // QUAN TRỌNG: Chỉ throw error cho status 401
    if (response.status === 401 && !options.skipAuth) {
        const error = new Error(data?.message || 'Unauthorized');
        (error as any).status = 401;
        (error as any).data = data;
        throw error;
    }

    // Các lỗi khác vẫn throw nhưng không xử lý đặc biệt
    if (!response.ok) {
        const error = new Error(data?.message || `HTTP ${response.status}`);
        (error as any).status = response.status;
        (error as any).data = data;
        throw error;
    }

    return data as T;
};

// Hàm refresh token - ĐÃ SỬA
const refreshAccessToken = async (): Promise<string> => {
    console.log('Refreshing access token...');

    const refreshToken = localStorage.getItem('refresh_token');
    if (!refreshToken) {
        throw new Error('No refresh token available');
    }

    const response = await fetch(API_BASE_URL + '/auth/refresh', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${refreshToken}`,
        },
    });

    if (!response.ok) {
        // Refresh token cũng hết hạn
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');

        if (window.location.pathname !== '/login') {
            window.location.href = '/login';
        }

        throw new Error('Refresh token expired');
    }

    const data = await response.json();

    if (!data.success || !data.data?.token) {
        throw new Error('Invalid refresh response');
    }

    const newAccessToken = data.data.token;
    localStorage.setItem('access_token', newAccessToken);

    if (data.data.refresh_token) {
        localStorage.setItem('refresh_token', data.data.refresh_token);
    }

    console.log('Token refreshed successfully');
    return newAccessToken;
};

// Hàm chính để gọi API - ĐÃ ĐƠN GIẢN HÓA
const apiFetch = async <T = any>(
    endpoint: string,
    options: FetchOptions = {}
): Promise<T> => {
    const url = API_BASE_URL + endpoint + buildQuery(options.params);

    // Bỏ qua xử lý auth cho các endpoint không cần token
    if (options.skipAuth || endpoint.includes('/auth/login') || endpoint.includes('/auth/register')) {
        return makeRequest<T>(url, options);
    }

    try {
        return await makeRequest<T>(url, options);
    } catch (error: any) {
        // CHỈ xử lý lỗi 401 và có refresh token
        if (error.status === 401 && localStorage.getItem('refresh_token')) {
            console.log('Access token expired, refreshing...');

            try {
                const newToken = await refreshAccessToken();
                // Retry với token mới
                return await makeRequest<T>(url, options, newToken);
            } catch (refreshError) {
                // Refresh failed, đã xử lý redirect trong refreshAccessToken
                throw refreshError;
            }
        }

        // Các lỗi khác (404, 500, etc.) throw bình thường
        throw error;
    }
};

export default apiFetch;