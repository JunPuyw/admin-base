import apiFetch from './client';

/* ===================== TYPES ===================== */

export interface RewardTask {
    id?: number;
    code: string;
    name: string;
    description?: string;
    category: string;
    instructions: string;
    related_links?: string[];
    max_participants?: number;
    user_limit?: number;
    start_at?: string;
    end_at?: string;
    verification_type: 'manual' | 'automatic' | 'link_click' | 'screenshot';
    verification_url?: string;
    verification_instruction?: string;
    reward_type: 'points' | 'cash' | 'both';
    reward_amount: number;
    reward_time: 'instant' | 'review' | 'daily' | 'weekly';
    status: 'draft' | 'active' | 'inactive';
    created_by?: number;
    created_at?: string;
    updated_at?: string;
}

export interface UserRewardTask {
    id: number;
    user_id: number;
    reward_task_id: number;
    status: 'pending' | 'approved' | 'rejected';
    proof_data?: any;
    approved_by?: number;
    approved_at?: string;
    admin_note?: string;
    created_at: string;
    updated_at: string;
    user?: {
        id: number;
        name: string;
        email: string;
        avatar?: string;
    };
    reward_task?: RewardTask;
}

export interface PaginationMeta {
    total: number;
    current_page: number;
    last_page: number;
    per_page: number;
}

export interface PaginatedResponse<T> {
    data: T[];
    meta: PaginationMeta;
}

export interface ApiResponse<T = undefined> {
    success: boolean;
    message?: string;
    data?: T;
}

// Thêm index signature để có thể dùng Record<string, any>
export interface FilterParams {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    category?: string;
    user_id?: number;
    reward_task_id?: number;
    [key: string]: any; // Index signature để fix lỗi
}

export interface SubmitProofData {
    screenshots?: File[];
    click_url?: string;
    description?: string;
    attachments?: File[];
    admin_note?: string;
}

// Interface cho dữ liệu submit proof (JSON)
export interface SubmitProofPayload {
    screenshots?: string[];
    click_url?: string;
    description?: string;
    attachments?: string[];
    admin_note?: string;
}

/* ===================== API ===================== */

class TaskApi {
    /* ---------- Admin ---------- */

    getTasks(params?: FilterParams) {
        return apiFetch<PaginatedResponse<RewardTask>>(
            '/admin/reward-tasks',
            { params }
        );
    }

    getTask(id: number) {
        return apiFetch<{ data: RewardTask }>(
            `/admin/reward-tasks/${id}`
        );
    }

    createTask(data: Partial<RewardTask>) {
        // Ép kiểu đúng cách: unknown -> BodyInit
        return apiFetch<ApiResponse<RewardTask>>(
            '/admin/reward-tasks',
            {
                method: 'POST',
                body: data as unknown as BodyInit,
            }
        );
    }

    updateTask(id: number, data: Partial<RewardTask>) {
        return apiFetch<ApiResponse<RewardTask>>(
            `/admin/reward-tasks/${id}`,
            {
                method: 'PUT',
                body: data as unknown as BodyInit,
            }
        );
    }

    deleteTask(id: number) {
        return apiFetch<ApiResponse>(
            `/admin/reward-tasks/${id}`,
            {
                method: 'DELETE',
            }
        );
    }

    toggleTaskStatus(id: number) {
        return apiFetch<ApiResponse<{ id: number; status: string }>>(
            `/admin/reward-tasks/${id}/toggle-status`,
            {
                method: 'POST',
            }
        );
    }

    /* ---------- Submissions (Admin) ---------- */

    getSubmissions(params?: FilterParams) {
        return apiFetch<PaginatedResponse<UserRewardTask>>(
            '/admin/user-reward-tasks',
            { params }
        );
    }

    getSubmission(id: number) {
        return apiFetch<{ data: UserRewardTask }>(
            `/admin/user-reward-tasks/${id}`
        );
    }

    updateSubmission(
        id: number,
        data: { status: 'pending' | 'approved' | 'rejected'; admin_note?: string }
    ) {
        return apiFetch<ApiResponse<UserRewardTask>>(
            `/admin/user-reward-tasks/${id}`,
            {
                method: 'PUT',
                body: data as unknown as BodyInit,
            }
        );
    }

    approveSubmission(id: number) {
        return apiFetch<ApiResponse<UserRewardTask>>(
            `/admin/user-reward-tasks/${id}/approve`,
            { method: 'PUT' }
        );
    }

    rejectSubmission(id: number, admin_note: string) {
        const body = { admin_note };
        return apiFetch<ApiResponse<UserRewardTask>>(
            `/admin/user-reward-tasks/${id}/reject`,
            {
                method: 'PUT',
                body: body as unknown as BodyInit,
            }
        );
    }

    /* ---------- User ---------- */

    getUserTasks(params?: FilterParams) {
        return apiFetch<PaginatedResponse<RewardTask>>(
            '/reward-tasks',
            { params }
        );
    }

    getUserTask(id: number) {
        return apiFetch<{ data: RewardTask }>(
            `/reward-tasks/${id}`
        );
    }

    participateTask(taskId: number) {
        return apiFetch<ApiResponse<UserRewardTask>>(
            `/reward-tasks/${taskId}/participate`,
            { method: 'POST' }
        );
    }

    // Phương thức gửi proof với file (FormData)
    submitProofWithFiles(
        taskId: number,
        data: SubmitProofData
    ) {
        const formData = new FormData();

        // Thêm các file screenshots
        if (data.screenshots) {
            data.screenshots.forEach((file, index) => {
                formData.append(`screenshots[${index}]`, file);
            });
        }

        // Thêm các file attachments
        if (data.attachments) {
            data.attachments.forEach((file, index) => {
                formData.append(`attachments[${index}]`, file);
            });
        }

        // Thêm các trường text
        if (data.click_url) formData.append('click_url', data.click_url);
        if (data.description) formData.append('description', data.description);
        if (data.admin_note) formData.append('admin_note', data.admin_note);

        return apiFetch<ApiResponse<UserRewardTask>>(
            `/reward-tasks/${taskId}/submit`,
            {
                method: 'POST',
                body: formData, // FormData là BodyInit
            }
        );
    }

    // Phương thức gửi proof không có file (JSON)
    submitProof(
        taskId: number,
        data: SubmitProofPayload
    ) {
        return apiFetch<ApiResponse<UserRewardTask>>(
            `/reward-tasks/${taskId}/submit`,
            {
                method: 'POST',
                body: data as unknown as BodyInit,
            }
        );
    }

    getUserTaskSubmissions(params?: FilterParams) {
        return apiFetch<PaginatedResponse<UserRewardTask>>(
            '/user/reward-tasks',
            { params }
        );
    }

    getUserTaskSubmission(id: number) {
        return apiFetch<{ data: UserRewardTask }>(
            `/user/reward-tasks/${id}`
        );
    }

    /* ---------- Upload ---------- */

    uploadFile(file: File, type: 'screenshot' | 'attachment' = 'screenshot') {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('type', type);

        return apiFetch<ApiResponse<{ url: string }>>(
            '/upload',
            {
                method: 'POST',
                body: formData,
            }
        );
    }

    uploadMultipleFiles(files: File[], type: 'screenshot' | 'attachment' = 'screenshot') {
        const formData = new FormData();
        files.forEach((file, index) => {
            formData.append(`files[${index}]`, file);
        });
        formData.append('type', type);

        return apiFetch<ApiResponse<{ urls: string[] }>>(
            '/upload/multiple',
            {
                method: 'POST',
                body: formData,
            }
        );
    }
}

export default new TaskApi();