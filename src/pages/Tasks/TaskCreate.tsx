import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Save,
    X,
    ChevronLeft,
    Link as LinkIcon,
    Upload,
    FileText,
    AlertCircle,
    Info,
    Calendar,
    Users,
    Award,
    Clock,
} from 'lucide-react';

const TaskCreate: React.FC = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [taskData, setTaskData] = useState({
        // Thông tin cơ bản
        name: '',
        description: '',
        category: '',

        // Cách thực hiện
        instructions: '',
        relatedLinks: [''],

        // Điều kiện & giới hạn
        maxParticipants: 100,
        startDate: '',
        endDate: '',
        userLimit: 1,

        // Cách kiểm tra
        verificationType: 'link',
        verificationUrl: '',
        verificationInstruction: '',

        // Phần thưởng
        rewardType: 'points',
        rewardAmount: 0,
        rewardTime: 'after_approval',

        // Trạng thái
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
        { value: 'link', label: 'Người dùng gửi link', icon: LinkIcon },
        { value: 'image', label: 'Người dùng upload ảnh/video', icon: Upload },
        { value: 'text', label: 'Người dùng nhập nội dung text', icon: FileText },
        { value: 'admin_url', label: 'Admin kiểm tra qua URL', icon: AlertCircle },
    ];

    const rewardTypes = [
        { value: 'points', label: 'Điểm' },
        { value: 'money', label: 'Tiền' },
        { value: 'tokens', label: 'Tokens' },
    ];

    const rewardTimes = [
        { value: 'immediately', label: 'Ngay sau khi hoàn thành' },
        { value: 'after_approval', label: 'Sau khi admin duyệt' },
    ];

    const statuses = [
        { value: 'draft', label: 'Nháp' },
        { value: 'active', label: 'Công khai' },
        { value: 'paused', label: 'Tạm dừng' },
        { value: 'completed', label: 'Kết thúc' },
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setTaskData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const addRelatedLink = () => {
        setTaskData(prev => ({
            ...prev,
            relatedLinks: [...prev.relatedLinks, '']
        }));
    };

    const updateRelatedLink = (index: number, value: string) => {
        const newLinks = [...taskData.relatedLinks];
        newLinks[index] = value;
        setTaskData(prev => ({
            ...prev,
            relatedLinks: newLinks
        }));
    };
    

    const removeRelatedLink = (index: number) => {
        const newLinks = taskData.relatedLinks.filter((_, i) => i !== index);
        setTaskData(prev => ({
            ...prev,
            relatedLinks: newLinks
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Task data:', taskData);
        // Handle form submission
        navigate('/tasks');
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
                            onClick={() => navigate('/tasks')}
                            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-2"
                        >
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            Quay lại danh sách
                        </button>
                        <h1 className="text-2xl font-bold text-gray-900">Tạo nhiệm vụ mới</h1>
                        <p className="mt-2 text-gray-600">
                            Tạo nhiệm vụ mới cho người dùng thực hiện
                        </p>
                    </div>
                    <div className="flex space-x-3">
                        <button
                            type="button"
                            onClick={() => navigate('/tasks')}
                            className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            form="taskForm"
                            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                        >
                            <Save className="h-4 w-4 mr-2" />
                            Lưu nhiệm vụ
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

            <form id="taskForm" onSubmit={handleSubmit} className="bg-white rounded-lg shadow">
                {/* Step 1: Basic Information */}
                {step === 1 && (
                    <div className="p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">Thông tin cơ bản</h2>
                        <div className="space-y-6">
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
                                    Mô tả chi tiết *
                                </label>
                                <textarea
                                    name="description"
                                    value={taskData.description}
                                    onChange={handleInputChange}
                                    rows={4}
                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    placeholder="Mô tả chi tiết về nhiệm vụ..."
                                    required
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
                                {taskData.relatedLinks.map((link, index) => (
                                    <div key={index} className="flex items-center space-x-2 mb-2">
                                        <input
                                            type="url"
                                            value={link}
                                            onChange={(e) => updateRelatedLink(index, e.target.value)}
                                            className="flex-1 block px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            placeholder="https://example.com"
                                        />
                                        {taskData.relatedLinks.length > 1 && (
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
                                            name="maxParticipants"
                                            value={taskData.maxParticipants}
                                            onChange={handleInputChange}
                                            min="1"
                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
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
                                            type="number"
                                            name="userLimit"
                                            value={taskData.userLimit}
                                            onChange={handleInputChange}
                                            min="1"
                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        />
                                        <span className="ml-2 text-gray-500">lần</span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Thời gian bắt đầu *
                                    </label>
                                    <div className="flex items-center">
                                        <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                                        <input
                                            type="datetime-local"
                                            name="startDate"
                                            value={taskData.startDate}
                                            onChange={handleInputChange}
                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Thời gian kết thúc *
                                    </label>
                                    <div className="flex items-center">
                                        <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                                        <input
                                            type="datetime-local"
                                            name="endDate"
                                            value={taskData.endDate}
                                            onChange={handleInputChange}
                                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            required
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
                                                className={`relative flex items-center p-4 border rounded-lg cursor-pointer ${taskData.verificationType === type.value
                                                    ? 'border-blue-500 bg-blue-50'
                                                    : 'border-gray-300 hover:border-gray-400'
                                                    }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="verificationType"
                                                    value={type.value}
                                                    checked={taskData.verificationType === type.value}
                                                    onChange={handleInputChange}
                                                    className="sr-only"
                                                />
                                                <div className={`flex items-center justify-center w-8 h-8 rounded mr-3 ${taskData.verificationType === type.value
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

                            {taskData.verificationType === 'admin_url' && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        URL để admin kiểm tra *
                                    </label>
                                    <input
                                        type="url"
                                        name="verificationUrl"
                                        value={taskData.verificationUrl}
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
                                    name="verificationInstruction"
                                    value={taskData.verificationInstruction}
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
                                        name="rewardType"
                                        value={taskData.rewardType}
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
                                            name="rewardAmount"
                                            value={taskData.rewardAmount}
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
                                                name="rewardTime"
                                                value={time.value}
                                                checked={taskData.rewardTime === time.value}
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
                        <h2 className="text-lg font-semibold text-gray-900 mb-6">Xác nhận thông tin</h2>

                        <div className="space-y-6">
                            {/* Basic Info Review */}
                            <div className="border-b border-gray-200 pb-6">
                                <h3 className="text-md font-medium text-gray-900 mb-3">Thông tin cơ bản</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Tên nhiệm vụ</p>
                                        <p className="text-sm font-medium text-gray-900">{taskData.name || 'Chưa nhập'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Danh mục</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {categories.find(c => c.value === taskData.category)?.label || 'Chưa chọn'}
                                        </p>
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
                                            {taskData.startDate ? new Date(taskData.startDate).toLocaleString() : 'Chưa đặt'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Thời gian kết thúc</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {taskData.endDate ? new Date(taskData.endDate).toLocaleString() : 'Chưa đặt'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Số người tối đa</p>
                                        <p className="text-sm font-medium text-gray-900">{taskData.maxParticipants}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Giới hạn mỗi user</p>
                                        <p className="text-sm font-medium text-gray-900">{taskData.userLimit} lần</p>
                                    </div>
                                </div>
                            </div>

                            {/* Verification Review */}
                            <div className="border-b border-gray-200 pb-6">
                                <h3 className="text-md font-medium text-gray-900 mb-3">Cách kiểm tra</h3>
                                <div>
                                    <p className="text-sm text-gray-500">Hình thức kiểm tra</p>
                                    <p className="text-sm font-medium text-gray-900">
                                        {verificationTypes.find(v => v.value === taskData.verificationType)?.label}
                                    </p>
                                </div>
                            </div>

                            {/* Rewards Review */}
                            <div className="pb-6">
                                <h3 className="text-md font-medium text-gray-900 mb-3">Phần thưởng</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Loại phần thưởng</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {rewardTypes.find(r => r.value === taskData.rewardType)?.label}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Số lượng</p>
                                        <p className="text-sm font-medium text-gray-900">{taskData.rewardAmount}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Thời điểm cộng thưởng</p>
                                        <p className="text-sm font-medium text-gray-900">
                                            {rewardTimes.find(r => r.value === taskData.rewardTime)?.label}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-between">
                            <button
                                type="button"
                                onClick={() => setStep(5)}
                                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Quay lại
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
                            >
                                Tạo nhiệm vụ
                            </button>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
};

export default TaskCreate;