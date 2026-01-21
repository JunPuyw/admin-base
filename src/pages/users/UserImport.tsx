import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Upload,
    Download,
    FileText,
    CheckCircle,
    XCircle,
    AlertCircle,
    Users,
    Clock,
    RefreshCw,
    Trash2,
    Eye,
    ChevronDown,
    FileSpreadsheet,
} from 'lucide-react';

const UserImport: React.FC = () => {
    const navigate = useNavigate();
    const [file, setFile] = useState<File | null>(null);
    const [importStep, setImportStep] = useState<'upload' | 'mapping' | 'review' | 'complete'>('upload');
    const [importResults, setImportResults] = useState({
        total: 0,
        success: 0,
        failed: 0,
        duplicates: 0,
    });

    const sampleData = [
        { name: 'Nguyễn Văn A', email: 'a@email.com', phone: '0912345678', tier: 'bronze' },
        { name: 'Trần Thị B', email: 'b@email.com', phone: '0923456789', tier: 'silver' },
    ];

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            // Simulate processing
            setTimeout(() => {
                setImportResults({
                    total: 100,
                    success: 85,
                    failed: 10,
                    duplicates: 5,
                });
                setImportStep('mapping');
            }, 1000);
        }
    };

    const handleStartImport = () => {
        setImportStep('review');
        // Simulate import process
        setTimeout(() => {
            setImportStep('complete');
        }, 2000);
    };

    const downloadTemplate = () => {
        const template = `name,email,phone,address,birthday,gender,tier,status
Nguyễn Văn A,a@email.com,0912345678,123 ABC,1990-01-01,male,bronze,active
Trần Thị B,b@email.com,0923456789,456 XYZ,1992-02-02,female,silver,active`;

        const blob = new Blob([template], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'user_import_template.csv';
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div>
            {/* Header */}
            <div className="mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center">
                        <button
                            onClick={() => navigate('/users')}
                            className="mr-4 p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Import người dùng</h1>
                            <p className="text-gray-600">Import nhiều người dùng từ file CSV/Excel</p>
                        </div>
                    </div>
                    <button
                        onClick={downloadTemplate}
                        className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                    >
                        <Download className="h-4 w-4 mr-2" />
                        Tải template
                    </button>
                </div>
            </div>

            {/* Steps Indicator */}
            <div className="mb-8">
                <div className="flex items-center justify-center">
                    {['upload', 'mapping', 'review', 'complete'].map((step, index) => (
                        <div key={step} className="flex items-center">
                            <div className={`h-8 w-8 rounded-full flex items-center justify-center ${importStep === step
                                    ? 'bg-blue-600 text-white'
                                    : index < ['upload', 'mapping', 'review', 'complete'].indexOf(importStep)
                                        ? 'bg-green-600 text-white'
                                        : 'bg-gray-200 text-gray-600'
                                }`}>
                                {index + 1}
                            </div>
                            <div className="ml-2 text-sm font-medium capitalize">{step}</div>
                            {index < 3 && (
                                <div className={`h-1 w-16 mx-4 ${index < ['upload', 'mapping', 'review', 'complete'].indexOf(importStep)
                                        ? 'bg-green-600'
                                        : 'bg-gray-200'
                                    }`} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Upload Step */}
            {importStep === 'upload' && (
                <div className="max-w-2xl mx-auto">
                    <div className="bg-white rounded-lg shadow p-8 text-center">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Upload className="h-8 w-8 text-blue-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload file người dùng</h3>
                        <p className="text-gray-600 mb-6">
                            Tải lên file CSV hoặc Excel chứa thông tin người dùng.
                            <br />
                            Tải template để xem định dạng yêu cầu.
                        </p>

                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 mb-6">
                            <input
                                type="file"
                                id="file-upload"
                                accept=".csv,.xlsx,.xls"
                                onChange={handleFileUpload}
                                className="hidden"
                            />
                            <label
                                htmlFor="file-upload"
                                className="cursor-pointer flex flex-col items-center"
                            >
                                <FileSpreadsheet className="h-12 w-12 text-gray-400 mb-4" />
                                <p className="text-sm text-gray-600 mb-2">
                                    Kéo thả file vào đây hoặc click để chọn
                                </p>
                                <p className="text-xs text-gray-500">
                                    Hỗ trợ: CSV, XLSX (tối đa 10MB)
                                </p>
                            </label>
                        </div>

                        <div className="bg-gray-50 rounded-lg p-6 text-left">
                            <h4 className="text-sm font-medium text-gray-900 mb-3">Hướng dẫn</h4>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="flex items-start">
                                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                    <span>File phải có định dạng CSV hoặc Excel</span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                    <span>Cột bắt buộc: name, email, phone</span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                    <span>Email phải là duy nhất trong hệ thống</span>
                                </li>
                                <li className="flex items-start">
                                    <AlertCircle className="h-4 w-4 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                                    <span>Dung lượng file không quá 10MB</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}

            {/* Mapping Step */}
            {importStep === 'mapping' && (
                <div className="bg-white rounded-lg shadow">
                    <div className="p-6 border-b border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900">Ánh xạ cột dữ liệu</h3>
                        <p className="text-gray-600 mt-1">Map các cột trong file với trường dữ liệu trong hệ thống</p>
                    </div>

                    <div className="p-6">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead>
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                            Cột file
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                            Map với trường
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                            Mẫu dữ liệu
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                            Trạng thái
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-4 py-3">
                                            <span className="text-sm font-medium text-gray-900">name</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <select className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                                                <option value="name">Tên người dùng</option>
                                            </select>
                                        </td>
                                        <td className="px-4 py-3">
                                            <code className="text-sm bg-gray-100 px-2 py-1 rounded">Nguyễn Văn A</code>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                                                <CheckCircle className="h-3 w-3 mr-1" />
                                                OK
                                            </span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3">
                                            <span className="text-sm font-medium text-gray-900">email</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <select className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                                                <option value="email">Email</option>
                                            </select>
                                        </td>
                                        <td className="px-4 py-3">
                                            <code className="text-sm bg-gray-100 px-2 py-1 rounded">a@email.com</code>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                                                <CheckCircle className="h-3 w-3 mr-1" />
                                                OK
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-8 flex justify-between">
                            <button
                                onClick={() => setImportStep('upload')}
                                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Quay lại
                            </button>
                            <button
                                onClick={handleStartImport}
                                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                            >
                                Tiếp tục xem trước
                                <ChevronDown className="h-4 w-4 ml-2" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Review Step */}
            {importStep === 'review' && (
                <div className="bg-white rounded-lg shadow">
                    <div className="p-6 border-b border-gray-200">
                        <div className="flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">Xem trước import</h3>
                                <p className="text-gray-600 mt-1">Kiểm tra dữ liệu trước khi import</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span className="text-sm text-gray-600">
                                    <Users className="h-4 w-4 inline mr-1" />
                                    {importResults.total} bản ghi
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                            <div className="bg-blue-50 rounded-lg p-4">
                                <div className="text-2xl font-bold text-blue-700">{importResults.total}</div>
                                <div className="text-sm text-blue-600">Tổng bản ghi</div>
                            </div>
                            <div className="bg-green-50 rounded-lg p-4">
                                <div className="text-2xl font-bold text-green-700">{importResults.success}</div>
                                <div className="text-sm text-green-600">Thành công</div>
                            </div>
                            <div className="bg-red-50 rounded-lg p-4">
                                <div className="text-2xl font-bold text-red-700">{importResults.failed}</div>
                                <div className="text-sm text-red-600">Lỗi</div>
                            </div>
                            <div className="bg-yellow-50 rounded-lg p-4">
                                <div className="text-2xl font-bold text-yellow-700">{importResults.duplicates}</div>
                                <div className="text-sm text-yellow-600">Trùng lặp</div>
                            </div>
                        </div>

                        {/* Sample Data */}
                        <div className="mb-6">
                            <h4 className="text-sm font-medium text-gray-900 mb-3">Xem trước dữ liệu</h4>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                                Tên
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                                Email
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                                SĐT
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                                Hạng
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                                Trạng thái
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {sampleData.map((user, index) => (
                                            <tr key={index} className="hover:bg-gray-50">
                                                <td className="px-4 py-3">
                                                    <div className="text-sm text-gray-900">{user.name}</div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="text-sm text-gray-900">{user.email}</div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="text-sm text-gray-900">{user.phone}</div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                                                        {user.tier === 'bronze' ? 'Đồng' : 'Bạc'}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                                                        <CheckCircle className="h-3 w-3 mr-1" />
                                                        OK
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                            <button
                                onClick={() => setImportStep('mapping')}
                                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Quay lại
                            </button>
                            <div className="flex space-x-2">
                                <button
                                    onClick={() => {
                                        setImportStep('complete');
                                    }}
                                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                                >
                                    <Upload className="h-4 w-4 mr-2" />
                                    Bắt đầu import
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Complete Step */}
            {importStep === 'complete' && (
                <div className="max-w-2xl mx-auto">
                    <div className="bg-white rounded-lg shadow p-8 text-center">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Import hoàn tất!</h3>
                        <p className="text-gray-600 mb-6">
                            Đã import thành công {importResults.success} người dùng
                        </p>

                        <div className="bg-gray-50 rounded-lg p-6 mb-6">
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Tổng bản ghi:</span>
                                    <span className="text-sm font-medium text-gray-900">{importResults.total}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Thành công:</span>
                                    <span className="text-sm font-medium text-green-600">{importResults.success}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Thất bại:</span>
                                    <span className="text-sm font-medium text-red-600">{importResults.failed}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Trùng lặp:</span>
                                    <span className="text-sm font-medium text-yellow-600">{importResults.duplicates}</span>
                                </div>
                            </div>
                        </div>

                        {importResults.failed > 0 && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                                <div className="flex items-start">
                                    <AlertCircle className="h-5 w-5 text-red-500 mr-3 mt-0.5" />
                                    <div className="text-left">
                                        <p className="text-sm font-medium text-red-800">
                                            Có {importResults.failed} bản ghi lỗi
                                        </p>
                                        <p className="text-sm text-red-700 mt-1">
                                            Tải file log để xem chi tiết lỗi
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <button
                                onClick={() => navigate('/users')}
                                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Quay lại danh sách
                            </button>
                            <button
                                onClick={() => {
                                    setImportStep('upload');
                                    setFile(null);
                                }}
                                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                            >
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Import tiếp
                            </button>
                            {importResults.failed > 0 && (
                                <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                    <Download className="h-4 w-4 mr-2" />
                                    Tải file lỗi
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserImport;