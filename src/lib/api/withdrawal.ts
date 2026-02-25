import apiFetch from './client';

export interface WithdrawRequest {
    id: number;
    user_id: number;
    user_name: string;
    amount: string | number; // API trả về string, nhưng có thể convert sang number khi dùng
    status: 'pending' | 'completed' | 'failed' | 'cancelled'; // API trả về chữ thường
    completed_at: string | null;
    created_at: string;
    updated_at: string;
    bank_name: string | null;
    account_number: string | null;
    account_holder: string;
    qr_code: string | null;
    transfer_content: string;
    user: {
        id: number;
        name: string;
        email: string;
    };
}

export interface FilterParams {
    page?: number;
    limit?: number;
    search?: string;
    status?: string; // 'pending', 'completed', 'failed', 'cancelled'
    user_id?: number;
    from_date?: string;
    to_date?: string;
    [key: string]: any;
}

export interface PaginatedResponse<T> {
    success: boolean;
    message: string;
    data: T[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

export interface ApiResponse<T = undefined> {
    success: boolean;
    message: string;
    data?: T;
}

class WithdrawalApi {
    /**
     * Lấy danh sách yêu cầu rút tiền (có phân trang và lọc)
     * GET /admin/withdrawals
     */
    getWithdrawals(params?: FilterParams) {
        return apiFetch<PaginatedResponse<WithdrawRequest>>('/admin/withdrawals', { params });
    }

    /**
     * Xem chi tiết một yêu cầu
     * GET /admin/withdrawals/{id}
     */
    getWithdrawal(id: number) {
        return apiFetch<ApiResponse<WithdrawRequest>>(`/admin/withdrawals/${id}`);
    }

    /**
     * Hoàn tất yêu cầu (admin duyệt)
     * PATCH /admin/withdrawals/{id}/complete
     */
    completeWithdrawal(id: number) {
        return apiFetch<ApiResponse>(`/admin/withdrawals/${id}/complete`, {
            method: 'PATCH',
        });
    }

    /**
     * Từ chối yêu cầu
     * PATCH /admin/withdrawals/{id}/reject
     */
    rejectWithdrawal(id: number, admin_note: string = '') {
        const body = { admin_note };
        return apiFetch<ApiResponse>(`/admin/withdrawals/${id}/reject`, {
            method: 'PATCH',
            body: body as unknown as BodyInit,
        });
    }
}

export default new WithdrawalApi();