import React, { useState } from 'react';
import {
  BarChart3,
  LineChart,
  PieChart,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  ShoppingBag,
  Gift,
  Calendar,
  Download,
  Filter,
  RefreshCw,
  ChevronDown,
  Eye,
  Share2,
  Maximize2,
  Download as DownloadIcon,
  Clock,
  Activity,
  Target,
  Award,
  BarChart,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
} from 'lucide-react';

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('30days');
  const [activeChart, setActiveChart] = useState('revenue');
  
  // Mock data
  const revenueData = [
    { month: 'Jan', revenue: 4000, users: 2400 },
    { month: 'Feb', revenue: 3000, users: 1398 },
    { month: 'Mar', revenue: 2000, users: 9800 },
    { month: 'Apr', revenue: 2780, users: 3908 },
    { month: 'May', revenue: 1890, users: 4800 },
    { month: 'Jun', revenue: 2390, users: 3800 },
    { month: 'Jul', revenue: 3490, users: 4300 },
  ];

  const platformData = [
    { name: 'Shopee', value: 45, color: '#3B82F6' },
    { name: 'Lazada', value: 25, color: '#10B981' },
    { name: 'Tiki', value: 15, color: '#8B5CF6' },
    { name: 'Traveloka', value: 10, color: '#F59E0B' },
    { name: 'Khác', value: 5, color: '#EF4444' },
  ];

  const topProducts = [
    { name: 'iPhone 14 Pro', sales: 1245, growth: 12.5 },
    { name: 'AirPods Pro', sales: 892, growth: 8.2 },
    { name: 'MacBook Air', sales: 645, growth: -3.2 },
    { name: 'Samsung TV', sales: 521, growth: 15.7 },
    { name: 'Nike Shoes', sales: 432, growth: 5.4 },
  ];

  const userSegments = [
    { segment: 'Mới', count: 2450, growth: 12.5 },
    { segment: 'Thường xuyên', count: 1890, growth: 8.2 },
    { segment: 'VIP', count: 850, growth: 25.7 },
    { segment: 'Không hoạt động', count: 320, growth: -5.4 },
  ];

  const kpiCards = [
    {
      title: 'Tổng doanh thu',
      value: '₫245.2M',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Người dùng hoạt động',
      value: '5,423',
      change: '+8.2%',
      trend: 'up',
      icon: Users,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Tỷ lệ chuyển đổi',
      value: '4.8%',
      change: '+1.2%',
      trend: 'up',
      icon: Target,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Giá trị đơn trung bình',
      value: '₫524,000',
      change: '-2.3%',
      trend: 'down',
      icon: Award,
      color: 'bg-orange-100 text-orange-600',
    },
  ];

  const timeRanges = [
    { id: '7days', label: '7 ngày' },
    { id: '30days', label: '30 ngày' },
    { id: '90days', label: '90 ngày' },
    { id: '1year', label: '1 năm' },
  ];

  const charts = [
    { id: 'revenue', label: 'Doanh thu', icon: BarChart },
    { id: 'users', label: 'Người dùng', icon: Users },
    { id: 'conversion', label: 'Chuyển đổi', icon: Target },
    { id: 'platforms', label: 'Nền tảng', icon: PieChart },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Phân tích & Báo cáo</h1>
            <p className="mt-2 text-gray-600">
              Thống kê và phân tích hiệu suất hệ thống
            </p>
          </div>
          <div className="flex space-x-2 mt-4 sm:mt-0">
            <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2" />
              Xuất báo cáo
            </button>
            <button className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
              <RefreshCw className="h-4 w-4 mr-2" />
              Làm mới
            </button>
          </div>
        </div>
      </div>

      {/* Time Range Selector */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center space-x-4 mb-4 sm:mb-0">
            <div className="flex items-center">
              <Calendar className="h-5 w-5 text-gray-400 mr-2" />
              <span className="text-sm font-medium text-gray-700">Khoảng thời gian:</span>
            </div>
            <div className="flex space-x-1">
              {timeRanges.map((range) => (
                <button
                  key={range.id}
                  onClick={() => setTimeRange(range.id)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md ${
                    timeRange === range.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <Filter className="h-4 w-4 mr-2" />
              Lọc nâng cao
              <ChevronDown className="h-4 w-4 ml-2" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpiCards.map((kpi, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                <p className="text-2xl font-semibold text-gray-900 mt-2">{kpi.value}</p>
                <div className="flex items-center mt-2">
                  {kpi.trend === 'up' ? (
                    <TrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDownIcon className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm font-medium ${
                    kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {kpi.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-2">so với kỳ trước</span>
                </div>
              </div>
              <div className={`p-3 rounded-lg ${kpi.color.split(' ')[0]}`}>
                <kpi.icon className={`h-6 w-6 ${kpi.color.split(' ')[1]}`} />
              </div>
            </div>
            <div className="mt-4">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${kpi.trend === 'up' ? 'bg-green-500' : 'bg-red-500'}`}
                  style={{ width: '75%' }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Main Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center">
                  <BarChart3 className="h-5 w-5 text-gray-400 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">Biểu đồ Doanh thu & Người dùng</h3>
                </div>
                <div className="flex space-x-2 mt-2 sm:mt-0">
                  {charts.map((chart) => (
                    <button
                      key={chart.id}
                      onClick={() => setActiveChart(chart.id)}
                      className={`inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-md ${
                        activeChart === chart.id
                          ? 'bg-blue-100 text-blue-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <chart.icon className="h-4 w-4 mr-2" />
                      {chart.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="h-80 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg">
                <div className="text-center">
                  <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Biểu đồ {activeChart} sẽ hiển thị ở đây</p>
                  <p className="text-sm text-gray-400 mt-1">Sử dụng thư viện chart như Recharts, Chart.js</p>
                </div>
              </div>
              
              {/* Chart Legend */}
              <div className="flex justify-center space-x-6 mt-6">
                <div className="flex items-center">
                  <div className="h-3 w-3 rounded-full bg-blue-500 mr-2"></div>
                  <span className="text-sm text-gray-600">Doanh thu</span>
                </div>
                <div className="flex items-center">
                  <div className="h-3 w-3 rounded-full bg-green-500 mr-2"></div>
                  <span className="text-sm text-gray-600">Người dùng mới</span>
                </div>
                <div className="flex items-center">
                  <div className="h-3 w-3 rounded-full bg-purple-500 mr-2"></div>
                  <span className="text-sm text-gray-600">Đơn hàng</span>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
              <div className="flex justify-end space-x-2">
                <button className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 hover:text-gray-900">
                  <Eye className="h-4 w-4 mr-2" />
                  Xem chi tiết
                </button>
                <button className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 hover:text-gray-900">
                  <Share2 className="h-4 w-4 mr-2" />
                  Chia sẻ
                </button>
                <button className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 hover:text-gray-900">
                  <Maximize2 className="h-4 w-4 mr-2" />
                  Mở rộng
                </button>
                <button className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 hover:text-gray-900">
                  <DownloadIcon className="h-4 w-4 mr-2" />
                  Tải xuống
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Platform Distribution */}
        <div>
          <div className="bg-white rounded-lg shadow h-full">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <PieChart className="h-5 w-5 text-gray-400 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900">Phân bổ Nền tảng</h3>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <DownloadIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="h-64 flex items-center justify-center">
                <div className="text-center">
                  <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Biểu đồ phân bổ nền tảng</p>
                </div>
              </div>
              
              {/* Platform List */}
              <div className="space-y-3 mt-4">
                {platformData.map((platform, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div 
                        className="h-3 w-3 rounded-full mr-2"
                        style={{ backgroundColor: platform.color }}
                      ></div>
                      <span className="text-sm text-gray-700">{platform.name}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-900">{platform.value}%</span>
                      <div className="ml-2 w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full"
                          style={{ 
                            width: `${platform.value}%`,
                            backgroundColor: platform.color
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Activity className="h-5 w-5 text-gray-400 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Sản phẩm Bán chạy</h3>
              </div>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                Xem tất cả
              </button>
            </div>
          </div>
          <div className="p-6">
            <table className="min-w-full">
              <thead>
                <tr>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">
                    Sản phẩm
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">
                    Doanh số
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3">
                    Tăng trưởng
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {topProducts.map((product, index) => (
                  <tr key={index}>
                    <td className="py-3">
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                    </td>
                    <td className="py-3">
                      <div className="text-sm text-gray-900">{product.sales.toLocaleString()}</div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center">
                        {product.growth > 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm font-medium ${
                          product.growth > 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {product.growth > 0 ? '+' : ''}{product.growth}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* User Segments */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Users className="h-5 w-5 text-gray-400 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Phân khúc Người dùng</h3>
              </div>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                Xem chi tiết
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {userSegments.map((segment, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                      segment.segment === 'Mới' ? 'bg-blue-100' :
                      segment.segment === 'Thường xuyên' ? 'bg-green-100' :
                      segment.segment === 'VIP' ? 'bg-purple-100' : 'bg-gray-100'
                    }`}>
                      <Users className={`h-5 w-5 ${
                        segment.segment === 'Mới' ? 'text-blue-600' :
                        segment.segment === 'Thường xuyên' ? 'text-green-600' :
                        segment.segment === 'VIP' ? 'text-purple-600' : 'text-gray-600'
                      }`} />
                    </div>
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-900">{segment.segment}</div>
                      <div className="text-sm text-gray-500">{segment.count.toLocaleString()} người dùng</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {segment.growth > 0 ? (
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                    )}
                    <span className={`text-sm font-medium ${
                      segment.growth > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {segment.growth > 0 ? '+' : ''}{segment.growth}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Segment Chart */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-600">Phân bổ người dùng</span>
                <span className="text-sm font-medium text-gray-900">100%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden flex">
                {userSegments.map((segment, index) => {
                  const percentage = (segment.count / 5510) * 100;
                  const colors = [
                    'bg-blue-500',
                    'bg-green-500',
                    'bg-purple-500',
                    'bg-gray-400',
                  ];
                  return (
                    <div
                      key={index}
                      className={`h-full ${colors[index]}`}
                      style={{ width: `${percentage}%` }}
                      title={`${segment.segment}: ${segment.count} users`}
                    />
                  );
                })}
              </div>
              <div className="flex justify-between mt-2">
                {userSegments.map((segment, index) => (
                  <span key={index} className="text-xs text-gray-500">
                    {Math.round((segment.count / 5510) * 100)}%
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="mt-6">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Chỉ số Hiệu suất</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">4.8</div>
                <div className="text-sm text-gray-600 mt-1">Đánh giá trung bình</div>
                <div className="flex justify-center mt-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">98.2%</div>
                <div className="text-sm text-gray-600 mt-1">Tỷ lệ phản hồi</div>
                <div className="text-xs text-green-600 mt-1">+2.4% so với tháng trước</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">24h</div>
                <div className="text-sm text-gray-600 mt-1">Thời gian xử lý TB</div>
                <div className="text-xs text-green-600 mt-1">-3h so với tháng trước</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">12.5k</div>
                <div className="text-sm text-gray-600 mt-1">Tổng lượt truy cập</div>
                <div className="text-xs text-green-600 mt-1">+15% so với tháng trước</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;