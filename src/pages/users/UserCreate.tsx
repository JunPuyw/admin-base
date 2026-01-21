import { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  MapPin, 
  Shield, 
  CreditCard, 
  Upload, 
  Globe, 
  CheckCircle, 
  XCircle,
  ArrowLeft,
  Save,
  X
} from 'lucide-react';

const UserCreateForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    birthday: '',
    gender: 'male',
    address: '',
    password: '',
    confirmPassword: '',
    tier: 'bronze',
    status: 'active',
    sendWelcomeEmail: false,
    generatePassword: false,
    requirePasswordChange: false
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validation logic here
    console.log('Form submitted:', formData);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      birthday: '',
      gender: 'male',
      address: '',
      password: '',
      confirmPassword: '',
      tier: 'bronze',
      status: 'active',
      sendWelcomeEmail: false,
      generatePassword: false,
      requirePasswordChange: false
    });
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button className="flex items-center text-gray-600 hover:text-gray-900 mr-4">
                <ArrowLeft className="h-5 w-5 mr-1" />
                Quay lại
              </button>
              <h1 className="text-xl font-semibold text-gray-900">Tạo người dùng mới</h1>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleReset}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center"
              >
                <X className="h-4 w-4 mr-2" />
                Hủy
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 flex items-center"
              >
                <Save className="h-4 w-4 mr-2" />
                Tạo người dùng
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              {/* Form Header */}
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">Thông tin người dùng</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Điền đầy đủ thông tin bên dưới để tạo tài khoản người dùng mới
                </p>
              </div>

              {/* Form Content */}
              <div className="p-6">
                <form onSubmit={handleSubmit}>
                  <div className="space-y-8">
                    {/* Basic Information */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-900 mb-4 flex items-center">
                        <User className="h-4 w-4 mr-2 text-gray-400" />
                        Thông tin cơ bản
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Họ và tên *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                              errors.name ? 'border-red-300' : 'border-gray-300'
                            }`}
                            placeholder="Nguyễn Văn A"
                          />
                          {errors.name && (
                            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                              errors.email ? 'border-red-300' : 'border-gray-300'
                            }`}
                            placeholder="nguyenvana@email.com"
                          />
                          {errors.email && (
                            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Số điện thoại *
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                              errors.phone ? 'border-red-300' : 'border-gray-300'
                            }`}
                            placeholder="0912345678"
                          />
                          {errors.phone && (
                            <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Ngày sinh
                          </label>
                          <input
                            type="date"
                            name="birthday"
                            value={formData.birthday}
                            onChange={handleChange}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Giới tính
                          </label>
                          <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          >
                            <option value="male">Nam</option>
                            <option value="female">Nữ</option>
                            <option value="other">Khác</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Địa chỉ
                          </label>
                          <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            placeholder="123 Đường ABC, Quận 1, TP.HCM"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Account Security */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-900 mb-4 flex items-center">
                        <Shield className="h-4 w-4 mr-2 text-gray-400" />
                        Bảo mật tài khoản
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Mật khẩu *
                          </label>
                          <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                              errors.password ? 'border-red-300' : 'border-gray-300'
                            }`}
                            placeholder="••••••••"
                          />
                          {errors.password && (
                            <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                          )}
                          <p className="mt-1 text-xs text-gray-500">Mật khẩu tối thiểu 6 ký tự</p>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Xác nhận mật khẩu *
                          </label>
                          <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm ${
                              errors.confirmPassword ? 'border-red-300' : 'border-gray-300'
                            }`}
                            placeholder="••••••••"
                          />
                          {errors.confirmPassword && (
                            <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Account Settings */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-900 mb-4 flex items-center">
                        <CreditCard className="h-4 w-4 mr-2 text-gray-400" />
                        Cài đặt tài khoản
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Hạng thành viên
                          </label>
                          <select
                            name="tier"
                            value={formData.tier}
                            onChange={handleChange}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          >
                            <option value="bronze">Đồng</option>
                            <option value="silver">Bạc</option>
                            <option value="gold">Vàng</option>
                            <option value="platinum">Bạch kim</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Trạng thái
                          </label>
                          <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="pending">Pending</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Options */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-900 mb-4">Tùy chọn</h3>
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            id="sendWelcomeEmail"
                            name="sendWelcomeEmail"
                            checked={formData.sendWelcomeEmail}
                            onChange={handleChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <label htmlFor="sendWelcomeEmail" className="ml-2 block text-sm text-gray-900">
                            Gửi email chào mừng
                          </label>
                        </div>
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            id="generatePassword"
                            name="generatePassword"
                            checked={formData.generatePassword}
                            onChange={handleChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <label htmlFor="generatePassword" className="ml-2 block text-sm text-gray-900">
                            Tự động tạo mật khẩu
                          </label>
                        </div>
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            id="requirePasswordChange"
                            name="requirePasswordChange"
                            checked={formData.requirePasswordChange}
                            onChange={handleChange}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <label htmlFor="requirePasswordChange" className="ml-2 block text-sm text-gray-900">
                            Yêu cầu đổi mật khẩu khi đăng nhập đầu tiên
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Right Column - Preview & Actions */}
          <div className="lg:col-span-1">
            {/* Preview Card */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-sm font-medium text-gray-900 mb-4">Xem trước</h3>
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <User className="h-8 w-8 text-blue-600" />
                </div>
                <h4 className="font-medium text-gray-900 text-center">
                  {formData.name || 'Người dùng mới'}
                </h4>
                <p className="text-sm text-gray-500 text-center mt-1">
                  {formData.email || 'email@example.com'}
                </p>
                <div className="mt-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    formData.status === 'active'
                      ? 'bg-green-100 text-green-800'
                      : formData.status === 'inactive'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {formData.status === 'active'
                      ? 'Active'
                      : formData.status === 'inactive'
                      ? 'Inactive'
                      : 'Pending'}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 ml-2">
                    {formData.tier === 'bronze' ? 'Đồng' :
                     formData.tier === 'silver' ? 'Bạc' :
                     formData.tier === 'gold' ? 'Vàng' : 'Bạch kim'}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-sm font-medium text-gray-900 mb-4">Hành động nhanh</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                  <Upload className="h-4 w-4 mr-2" />
                  Tải lên ảnh đại diện
                </button>
                <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                  <Globe className="h-4 w-4 mr-2" />
                  Tạo mã giới thiệu
                </button>
                <button className="w-full flex items-center justify-center px-4 py-2 border border-blue-300 text-blue-700 rounded-md text-sm font-medium hover:bg-blue-50">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Kiểm tra thông tin
                </button>
              </div>
            </div>

            {/* Form Validation Status */}
            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Trạng thái xác thực</h4>
              <div className="space-y-2">
                <div className="flex items-center">
                  {formData.name ? (
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500 mr-2" />
                  )}
                  <span className="text-sm text-gray-600">Tên người dùng</span>
                </div>
                <div className="flex items-center">
                  {formData.email && /\S+@\S+\.\S+/.test(formData.email) ? (
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500 mr-2" />
                  )}
                  <span className="text-sm text-gray-600">Email hợp lệ</span>
                </div>
                <div className="flex items-center">
                  {formData.phone && /^\d{10}$/.test(formData.phone) ? (
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500 mr-2" />
                  )}
                  <span className="text-sm text-gray-600">Số điện thoại</span>
                </div>
                <div className="flex items-center">
                  {formData.password && formData.password.length >= 6 ? (
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500 mr-2" />
                  )}
                  <span className="text-sm text-gray-600">Mật khẩu đủ mạnh</span>
                </div>
                <div className="flex items-center">
                  {formData.password && formData.confirmPassword && formData.password === formData.confirmPassword ? (
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500 mr-2" />
                  )}
                  <span className="text-sm text-gray-600">Mật khẩu khớp</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserCreateForm;