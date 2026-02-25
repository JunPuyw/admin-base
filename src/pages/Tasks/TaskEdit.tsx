import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Save,
    X,
    ChevronLeft,
    Link as LinkIcon,
    Upload,
    FileText,
    AlertCircle,
    Calendar,
    Users,
    Award,
    Clock,
    Trash2,
} from 'lucide-react';
import taskApi, { type RewardTask } from '../../lib/api/taskApi';

// Tạo một interface để xử lý form state
interface TaskFormData {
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
    id?: number;
    created_by?: number;
    created_at?: string;
    updated_at?: string;
}

const TaskEdit: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [taskData, setTaskData] = useState<TaskFormData>({
        code: '',
        name: '',
        description: undefined,
        category: '',
        instructions: '',
        related_links: [],
        max_participants: undefined,
        user_limit: 1,
        start_at: '',
        end_at: '',
        verification_type: 'link_click',
        verification_url: undefined,
        verification_instruction: undefined,
        reward_type: 'points',
        reward_amount: 0,
        reward_time: 'review',
        status: 'draft'
    });

    const categories = [
        { value: 'social', label: 'Mạng xã hội' },
        { value: 'content', label: 'Nội dung' },
        { value: 'survey', label: 'Khảo sát' },
        { value: 'marketing', label: 'Tiếp thị' },
        { value: 'other', label: 'Khác' },
    ];

    const verificationTypes = [
        { value: 'screenshot', label: 'Người dùng upload ảnh/video', icon: Upload },
        { value: 'link_click', label: 'Người dùng gửi link', icon: LinkIcon },
        { value: 'manual', label: 'Người dùng nhập nội dung text', icon: FileText },
        { value: 'automatic', label: 'Tự động xác thực', icon: AlertCircle },
    ];

    const rewardTypes = [
        { value: 'points', label: 'Điểm' },
        { value: 'cash', label: 'Tiền' },
        { value: 'both', label: 'Điểm và Tiền' },
    ];

    const rewardTimes = [
        { value: 'instant', label: 'Ngay sau khi hoàn thành' },
        { value: 'review', label: 'Sau khi admin duyệt' },
        { value: 'daily', label: 'Cộng hàng ngày' },
        { value: 'weekly', label: 'Cộng hàng tuần' },
    ];

    const statuses = [
        { value: 'draft', label: 'Nháp' },
        { value: 'active', label: 'Công khai' },
        { value: 'inactive', label: 'Tạm dừng' },
    ];

    useEffect(() => {
        if (id) {
            fetchTask();
        }
    }, [id]);

    const fetchTask = async () => {
        try {
            const response = await taskApi.getTask(parseInt(id!));
            const task = response.data;

            // Format data for form - chuyển đổi các giá trị null thành undefined
            setTaskData({
                ...task,
                description: task.description || undefined,
                related_links: task.related_links || [],
                max_participants: task.max_participants || undefined,
                user_limit: task.user_limit || 1,
                start_at: task.start_at ? task.start_at.slice(0, 16) : undefined,
                end_at: task.end_at ? task.end_at.slice(0, 16) : undefined,
                verification_url: task.verification_url || undefined,
                verification_instruction: task.verification_instruction || undefined,
                // Giữ nguyên các giá trị khác
                code: task.code,
                name: task.name,
                category: task.category,
                instructions: task.instructions,
                verification_type: task.verification_type,
                reward_type: task.reward_type,
                reward_amount: task.reward_amount,
                reward_time: task.reward_time,
                status: task.status,
                id: task.id,
                created_by: task.created_by,
                created_at: task.created_at,
                updated_at: task.updated_at,
            });
        } catch (error) {
            console.error('Error fetching task:', error);
            alert('Không thể tải thông tin nhiệm vụ');
            navigate('/tasks');
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setTaskData(prev => ({
            ...prev,
            [name]: value === '' ? undefined : value // Chuyển chuỗi rỗng thành undefined
        }));
    };

    const addRelatedLink = () => {
        setTaskData(prev => ({
            ...prev,
            related_links: [...(prev.related_links || []), '']
        }));
    };

    const updateRelatedLink = (index: number, value: string) => {
        const newLinks = [...(taskData.related_links || [])];
        newLinks[index] = value;
        setTaskData(prev => ({
            ...prev,
            related_links: newLinks
        }));
    };

    const removeRelatedLink = (index: number) => {
        const newLinks = (taskData.related_links || []).filter((_, i) => i !== index);
        setTaskData(prev => ({
            ...prev,
            related_links: newLinks
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!taskData.id) return;

        setLoading(true);

        try {
            if (!taskData.name.trim()) {
                throw new Error('Vui lòng nhập tên nhiệm vụ');
            }
            if (!taskData.category) {
                throw new Error('Vui lòng chọn danh mục');
            }
            if (!taskData.instructions.trim()) {
                throw new Error('Vui lòng nhập hướng dẫn thực hiện');
            }
            if (!taskData.reward_amount || taskData.reward_amount <= 0) {
                throw new Error('Vui lòng nhập số lượng phần thưởng hợp lệ');
            }

            // Chuẩn bị dữ liệu để gửi - chỉ gửi các trường cần thiết
            const submitData: Partial<RewardTask> = {
                code: taskData.code,
                name: taskData.name,
                description: taskData.description,
                category: taskData.category,
                instructions: taskData.instructions,
                related_links: (taskData.related_links || []).filter(link => link && link.trim() !== ''),
                max_participants: taskData.max_participants,
                user_limit: taskData.user_limit || 1,
                verification_type: taskData.verification_type,
                verification_url: taskData.verification_url,
                verification_instruction: taskData.verification_instruction,
                reward_type: taskData.reward_type,
                reward_amount: taskData.reward_amount,
                reward_time: taskData.reward_time,
                status: taskData.status,
            };

            // Chỉ thêm start_at và end_at nếu có giá trị
            if (taskData.start_at) {
                submitData.start_at = new Date(taskData.start_at).toISOString();
            }

            if (taskData.end_at) {
                submitData.end_at = new Date(taskData.end_at).toISOString();
            }

            const response = await taskApi.updateTask(taskData.id, submitData);

            if (response.success) {
                alert('Cập nhật nhiệm vụ thành công!');
                navigate('/tasks');
            } else {
                throw new Error(response.message || 'Không thể cập nhật nhiệm vụ');
            }
        } catch (error: any) {
            console.error('Error updating task:', error);
            if (error.validationErrors) {
                const errorMessages = Object.values(error.validationErrors).flat().join('\n');
                alert(`Lỗi xác thực:\n${errorMessages}`);
            } else {
                alert(error.message || 'Không thể cập nhật nhiệm vụ. Vui lòng thử lại.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!taskData.id) return;

        if (!window.confirm('Bạn có chắc chắn muốn xóa nhiệm vụ này?')) {
            return;
        }

        try {
            const response = await taskApi.deleteTask(taskData.id);
            if (response.success) {
                alert('Xóa nhiệm vụ thành công');
                navigate('/tasks');
            }
        } catch (error) {
            console.error('Error deleting task:', error);
            alert('Không thể xóa nhiệm vụ');
        }
    };

    const steps = [
        { number: 1, title: 'Thông tin cơ bản' },
        { number: 2, title: 'Cách thực hiện' },
        { number: 3, title: 'Điều kiện & giới hạn' },
        { number: 4, title: 'Cách kiểm tra' },
        { number: 5, title: 'Phần thưởng' },
        { number: 6, title: 'Xác nhận' },
    ];

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <button
                            onClick={() => navigate(`/tasks/${id}`)}
                            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-2"
                        >
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            Quay lại chi tiết
                        </button>
                        <h1 className="text-2xl font-bold text-gray-900">Chỉnh sửa nhiệm vụ</h1>
                        <p className="mt-2 text-gray-600">
                            Mã: {taskData.code}
                        </p>
                    </div>
                    <div className="flex space-x-3">
                        <button
                            type="button"
                            onClick={() => navigate(`/tasks/${id}`)}
                            className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            form="taskEditForm"
                            disabled={loading}
                            className={`inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'} ${loading && 'cursor-not-allowed'}`}
                        >
                            {loading ? (
                                <>
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                    Đang xử lý...
                                </>
                            ) : (
                                <>
                                    <Save className="h-4 w-4 mr-2" />
                                    Cập nhật
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Progress Steps */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    {steps.map((stepItem) => (
                        <React.Fragment key={stepItem.number}>
                            <div className="flex items-center">
                                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= stepItem.number
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-200 text-gray-600'
                                    }`}>
                                    {stepItem.number}
                                </div>
                                <span className={`ml-2 text-sm font-medium ${step >= stepItem.number
                                    ? 'text-blue-600'
                                    : 'text-gray-500'
                                    }`}>
                                    {stepItem.title}
                                </span>
                            </div>
                            {stepItem.number < steps.length && (
                                <div className="flex-1 h-1 mx-4 bg-gray-200"></div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>

            <form id="taskEditForm" onSubmit={handleSubmit} className="bg-white rounded-lg shadow">
                {/* Step 1: Basic Information */}
                {step === 1 && (
                    <div className="p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Thông tin cơ bản</h2>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Trạng thái *
                                </label>
                                <select
                                    name="status"
                                    value={taskData.status}
                                    onChange={handleInputChange}
                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    required
                                >
                                    {statuses.map((status) => (
                                        <option key={status.value} value={status.value}>
                                            {status.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Tên nhiệm vụ *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={taskData.name}
                                    onChange={handleInputChange}
                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    placeholder="Nhập tên nhiệm vụ"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Danh mục *
                                </label>
                                <select
                                    name="category"
                                    value={taskData.category}
                                    onChange={handleInputChange}
                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    required
                                >
                                    <option value="">Chọn danh mục</option>
                                    {categories.map((cat) => (
                                        <option key={cat.value} value={cat.value}>
                                            {cat.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Mô tả chi tiết
                                </label>
                                <textarea
                                    name="description"
                                    value={taskData.description || ''}
                                    onChange={handleInputChange}
                                    rows={4}
                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    placeholder="Mô tả chi tiết về nhiệm vụ..."
                                />
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between">
                            <div></div>
                            <button
                                type="button"
                                onClick={() => setStep(2)}
                                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                            >
                                Tiếp theo
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 2: How to do */}
                {step === 2 && (
                    <div className="p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Cách thực hiện</h2>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Hướng dẫn từng bước *
                                </label>
                                <textarea
                                    name="instructions"
                                    value={taskData.instructions}
                                    onChange={handleInputChange}
                                    rows={6}
                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    placeholder="Nhập hướng dẫn chi tiết từng bước để người dùng thực hiện..."
                                    required
                                />
                            </div>

                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className="block text-sm font-medium text-gray-700">
                                        Link liên quan (nếu có)
                                    </label>
                                    <button
                                        type="button"
                                        onClick={addRelatedLink}
                                        className="text-sm text-blue-600 hover:text-blue-700"
                                    >
                                        + Thêm link
                                    </button>
                                </div>
                                {(taskData.related_links || []).map((link, index) => (
                                    <div key={index} className="flex items-center space-x-2 mb-2">
                                        <input
                                            type="url"
                                            value={link}
                                            onChange={(e) => updateRelatedLink(index, e.target.value)}
                                            className="flex-1 block px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            placeholder="https://example.com"
                                        />
                                        {(taskData.related_links || []).length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeRelatedLink(index)}
                                                className="p-2 text-gray-400 hover:text-red-600"
                                            >
                                                <X className="h-4 w-4" />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between">
                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Quay lại
                            </button>
                            <button
                                type="button"
                                onClick={() => setStep(3)}
                                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                            >
                                Tiếp theo
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 3: Conditions & Limits */}
                {step === 3 && (
                    <div className="p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Điều kiện & Giới hạn</h2>
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Số người tối đa
                                    </label>
                                    <div className="flex items-center">
                                        <Users className="h-5 w-5 text-gray-400 mr-2" />
                                        <input
                                            type="number"
                                            name="max_participants"
                                            value={taskData.max_participants || ''}
                                            onChange={(e) => {
                                                const value = e.target.value === '' ? undefined : parseInt(e.target.value);
                                                setTaskData(prev => ({
                                                    ...prev,
                                                    max_participants: value
                                                }));
                                            }}
                                            min="1"
                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            placeholder="Không giới hạn"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Mỗi user được làm
                                    </label>
                                    <div className="flex items-center">
                                        <Users className="h-5 w-5 text-gray-400 mr-2" />
                                        <input
                                            type="hidden"
                                            name="user_limit"
                                            value="1"
                                        />
                                        <span className="ml-2 text-gray-500">1 - lần</span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Thời gian bắt đầu
                                    </label>
                                    <div className="flex items-center">
                                        <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                                        <input
                                            type="datetime-local"
                                            name="start_at"
                                            value={taskData.start_at || ''}
                                            onChange={handleInputChange}
                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Thời gian kết thúc
                                    </label>
                                    <div className="flex items-center">
                                        <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                                        <input
                                            type="datetime-local"
                                            name="end_at"
                                            value={taskData.end_at || ''}
                                            onChange={handleInputChange}
                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between">
                            <button
                                type="button"
                                onClick={() => setStep(2)}
                                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Quay lại
                            </button>
                            <button
                                type="button"
                                onClick={() => setStep(4)}
                                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                            >
                                Tiếp theo
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 4: Verification */}
                {step === 4 && (
                    <div className="p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Cách kiểm tra hoàn thành</h2>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-3">
                                    Chọn hình thức kiểm tra *
                                </label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {verificationTypes.map((type) => {
                                        const Icon = type.icon;
                                        return (
                                            <label
                                                key={type.value}
                                                className={`relative flex items-center p-4 border rounded-lg cursor-pointer ${taskData.verification_type === type.value
                                                    ? 'border-blue-500 bg-blue-50'
                                                    : 'border-gray-300 hover:border-gray-400'
                                                    }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="verification_type"
                                                    value={type.value}
                                                    checked={taskData.verification_type === type.value}
                                                    onChange={handleInputChange}
                                                    className="sr-only"
                                                />
                                                <div className={`flex items-center justify-center w-8 h-8 rounded mr-3 ${taskData.verification_type === type.value
                                                    ? 'bg-blue-100 text-blue-600'
                                                    : 'bg-gray-100 text-gray-600'
                                                    }`}>
                                                    <Icon className="h-4 w-4" />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {type.label}
                                                    </div>
                                                </div>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>

                            {taskData.verification_type === 'link_click' && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        URL cần kiểm tra
                                    </label>
                                    <input
                                        type="url"
                                        name="verification_url"
                                        value={taskData.verification_url || ''}
                                        onChange={handleInputChange}
                                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        placeholder="https://example.com/verify"
                                    />
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Hướng dẫn kiểm tra cho người dùng
                                </label>
                                <textarea
                                    name="verification_instruction"
                                    value={taskData.verification_instruction || ''}
                                    onChange={handleInputChange}
                                    rows={3}
                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    placeholder="Hướng dẫn chi tiết cách thức kiểm tra..."
                                />
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between">
                            <button
                                type="button"
                                onClick={() => setStep(3)}
                                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Quay lại
                            </button>
                            <button
                                type="button"
                                onClick={() => setStep(5)}
                                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                            >
                                Tiếp theo
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 5: Rewards */}
                {step === 5 && (
                    <div className="p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Phần thưởng</h2>
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Loại phần thưởng *
                                    </label>
                                    <select
                                        name="reward_type"
                                        value={taskData.reward_type}
                                        onChange={handleInputChange}
                                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    >
                                        {rewardTypes.map((type) => (
                                            <option key={type.value} value={type.value}>
                                                {type.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Số lượng *
                                    </label>
                                    <div className="flex items-center">
                                        <Award className="h-5 w-5 text-gray-400 mr-2" />
                                        <input
                                            type="number"
                                            name="reward_amount"
                                            value={taskData.reward_amount}
                                            onChange={handleInputChange}
                                            min="0"
                                            step="1"
                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Thời điểm cộng thưởng *
                                </label>
                                <div className="space-y-2">
                                    {rewardTimes.map((time) => (
                                        <label key={time.value} className="flex items-center">
                                            <input
                                                type="radio"
                                                name="reward_time"
                                                value={time.value}
                                                checked={taskData.reward_time === time.value}
                                                onChange={handleInputChange}
                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                            />
                                            <span className="ml-3 text-sm text-gray-700">
                                                {time.label}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between">
                            <button
                                type="button"
                                onClick={() => setStep(4)}
                                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Quay lại
                            </button>
                            <button
                                type="button"
                                onClick={() => setStep(6)}
                                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                            >
                                Tiếp theo
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 6: Final Review */}
                {step === 6 && (
                    <div className="p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-gray-900">Xác nhận thông tin</h2>
                            <button
                                type="button"
                                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                onClick={() => window.print()}
                            >
                                In/xuất PDF
                            </button>
                        </div>

                        <div className="space-y-6">
                            {/* Basic Info Review */}
                            <div className="border-b border-gray-200 pb-6">
                                <h3 className="text-md font-medium text-gray-900 mb-3">Thông tin cơ bản</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Mã nhiệm vụ</p>
                                        <p className="text-sm font-medium text-gray-900">{taskData.code}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Trạng thái</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {statuses.find(s => s.value === taskData.status)?.label}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Tên nhiệm vụ</p>
                                        <p className="text-sm font-medium text-gray-900">{taskData.name}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Danh mục</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {categories.find(c => c.value === taskData.category)?.label}
                                        </p>
                                    </div>
                                    <div className="col-span-2">
                                        <p className="text-sm text-gray-500">Mô tả</p>
                                        <p className="text-sm font-medium text-gray-900">{taskData.description || 'Không có mô tả'}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Conditions Review */}
                            <div className="border-b border-gray-200 pb-6">
                                <h3 className="text-md font-medium text-gray-900 mb-3">Điều kiện & Giới hạn</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Thời gian bắt đầu</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {taskData.start_at ? new Date(taskData.start_at).toLocaleString('vi-VN') : 'Không giới hạn'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Thời gian kết thúc</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {taskData.end_at ? new Date(taskData.end_at).toLocaleString('vi-VN') : 'Không giới hạn'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Số người tối đa</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {taskData.max_participants ? taskData.max_participants.toLocaleString() : 'Không giới hạn'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Giới hạn mỗi user</p>
                                        <p className="text-sm font-medium text-gray-900">{taskData.user_limit} lần</p>
                                    </div>
                                </div>
                            </div>

                            {/* Verification Review */}
                            <div className="border-b border-gray-200 pb-6">
                                <h3 className="text-md font-medium text-gray-900 mb-3">Cách kiểm tra</h3>
                                <div>
                                    <p className="text-sm text-gray-500">Hình thức kiểm tra</p>
                                    <p className="text-sm font-medium text-gray-900">
                                        {verificationTypes.find(v => v.value === taskData.verification_type)?.label}
                                    </p>
                                </div>
                                {taskData.verification_instruction && (
                                    <div className="mt-2">
                                        <p className="text-sm text-gray-500">Hướng dẫn kiểm tra</p>
                                        <p className="text-sm font-medium text-gray-900">{taskData.verification_instruction}</p>
                                    </div>
                                )}
                            </div>

                            {/* Instructions Review */}
                            <div className="border-b border-gray-200 pb-6">
                                <h3 className="text-md font-medium text-gray-900 mb-3">Hướng dẫn thực hiện</h3>
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <pre className="text-sm text-gray-900 whitespace-pre-line">
                                        {taskData.instructions}
                                    </pre>
                                </div>
                            </div>

                            {/* Related Links Review */}
                            {taskData.related_links && taskData.related_links.some(link => link && link.trim() !== '') && (
                                <div className="border-b border-gray-200 pb-6">
                                    <h3 className="text-md font-medium text-gray-900 mb-3">Link liên quan</h3>
                                    <div className="space-y-2">
                                        {taskData.related_links.filter(link => link && link.trim() !== '').map((link, index) => (
                                            <a
                                                key={index}
                                                href={link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center text-sm text-blue-600 hover:text-blue-800"
                                            >
                                                <LinkIcon className="h-4 w-4 mr-2" />
                                                {link}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Rewards Review */}
                            <div className="pb-6">
                                <h3 className="text-md font-medium text-gray-900 mb-3">Phần thưởng</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Loại phần thưởng</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {rewardTypes.find(r => r.value === taskData.reward_type)?.label}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Số lượng</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {taskData.reward_amount.toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="col-span-2">
                                        <p className="text-sm text-gray-500">Thời điểm cộng thưởng</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {rewardTimes.find(r => r.value === taskData.reward_time)?.label}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between">
                            <div className="flex space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setStep(5)}
                                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                >
                                    Quay lại
                                </button>
                                <button
                                    type="button"
                                    className="inline-flex items-center px-4 py-2 border border-red-300 text-red-700 rounded-md text-sm font-medium bg-white hover:bg-red-50"
                                    onClick={handleDelete}
                                >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Xóa nhiệm vụ
                                </button>
                            </div>
                            <div className="flex space-x-3">
                                <button
                                    type="button"
                                    onClick={() => navigate(`/tasks/${id}`)}
                                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                >
                                    Xem trước
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${loading ? 'bg-green-400' : 'bg-green-600 hover:bg-green-700'} ${loading && 'cursor-not-allowed'}`}
                                >
                                    {loading ? 'Đang cập nhật...' : 'Cập nhật nhiệm vụ'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
};

export default TaskEdit;