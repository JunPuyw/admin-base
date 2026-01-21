import React, { useState } from 'react';
import {
    Search,
    Filter,
    Download,
    Plus,
    Edit,
    Trash2,
    Eye,
    Package,
    DollarSign,
    TrendingUp,
    TrendingDown,
    Star,
    Award,
    Image as ImageIcon,
} from 'lucide-react';

const Gifts: React.FC = () => {
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = [
        { id: 'all', label: 'Tất cả', count: 45 },
        { id: 'electronics', label: 'Điện tử', count: 12 },
        { id: 'vouchers', label: 'Voucher', count: 18 },
        { id: 'fashion', label: 'Thời trang', count: 8 },
        { id: 'home', label: 'Gia dụng', count: 7 },
    ];

    const gifts = [
        {
            id: 'GFT001',
            name: 'AirPods Pro 2',
            category: 'electronics',
            points: 5000,
            stock: 25,
            price: '₫5,000,000',
            status: 'active',
            featured: true,
            image: 'https://via.placeholder.com/60x60',
        },
        {
            id: 'GFT002',
            name: 'Voucher Shopee 500K',
            category: 'vouchers',
            points: 500,
            stock: 100,
            price: '₫500,000',
            status: 'active',
            featured: false,
            image: 'https://via.placeholder.com/60x60',
        },
        {
            id: 'GFT003',
            name: 'Áo thun Basic',
            category: 'fashion',
            points: 200,
            stock: 0,
            price: '₫200,000',
            status: 'out_of_stock',
            featured: false,
            image: 'https://via.placeholder.com/60x60',
        },
    ];

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Quản lý Quà tặng</h1>
                        <p className="mt-2 text-gray-600">
                            Quản lý danh mục quà tặng và điểm thưởng
                        </p>
                    </div>
                    <button className="mt-4  sm:mt-0 inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                        <Plus className="h-4 w-4 mr-2" />
                        Thêm quà tặng
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-blue-100">
                            <Package className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Tổng quà tặng</p>
                            <p className="text-2xl font-semibold text-gray-900">45</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-green-100">
                            <DollarSign className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Tổng giá trị</p>
                            <p className="text-2xl font-semibold text-gray-900">₫120M</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-purple-100">
                            <TrendingUp className="h-6 w-6 text-purple-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Đã đổi</p>
                            <p className="text-2xl font-semibold text-gray-900">1,234</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-red-100">
                            <TrendingDown className="h-6 w-6 text-red-600" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Hết hàng</p>
                            <p className="text-2xl font-semibold text-gray-900">8</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-lg shadow mb-6">
                <div className="border-b border-gray-200">
                    <nav className="flex overflow-x-auto">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`py-4 px-6 text-sm font-medium border-b-2 whitespace-nowrap ${selectedCategory === category.id
                                    ? 'border-blue-500 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                {category.label}
                                <span className={`ml-2 px-2 py-1 text-xs rounded-full ${selectedCategory === category.id
                                    ? 'bg-blue-100 text-blue-600'
                                    : 'bg-gray-100 text-gray-600'
                                    }`}>
                                    {category.count}
                                </span>
                            </button>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Search and Actions */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                placeholder="Tìm kiếm quà tặng..."
                            />
                        </div>
                    </div>
                    <div className="flex space-x-2">
                        <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                            <Filter className="h-4 w-4 mr-2" />
                            Lọc
                        </button>
                        <button className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                            <Download className="h-4 w-4 mr-2" />
                            Xuất Excel
                        </button>
                    </div>
                </div>
            </div>

            {/* Gifts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gifts.map((gift) => (
                    <div key={gift.id} className="bg-white rounded-lg shadow overflow-hidden">
                        {/* Image */}
                        <div className="h-48 bg-gray-100 relative">
                            {gift.image ? (
                                <img
                                    src={gift.image}
                                    alt={gift.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <ImageIcon className="h-12 w-12 text-gray-400" />
                                </div>
                            )}
                            {gift.featured && (
                                <div className="absolute top-3 left-3">
                                    <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
                                        <Star className="h-3 w-3 mr-1" />
                                        Nổi bật
                                    </span>
                                </div>
                            )}
                            <div className="absolute top-3 right-3">
                                <span className={`px-2 py-1 rounded text-xs font-medium ${gift.status === 'active' ? 'bg-green-100 text-green-800' :
                                    gift.status === 'out_of_stock' ? 'bg-red-100 text-red-800' :
                                        'bg-gray-100 text-gray-800'
                                    }`}>
                                    {gift.status === 'active' ? 'Còn hàng' : 'Hết hàng'}
                                </span>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-semibold text-gray-900">{gift.name}</h3>
                                <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                                    {gift.category}
                                </span>
                            </div>

                            <p className="text-sm text-gray-600 mb-4">ID: {gift.id}</p>

                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <p className="text-sm text-gray-500">Điểm thưởng</p>
                                    <p className="text-lg font-semibold text-gray-900 flex items-center">
                                        <Award className="h-4 w-4 text-yellow-500 mr-1" />
                                        {gift.points.toLocaleString()}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Giá trị</p>
                                    <p className="text-lg font-semibold text-gray-900">{gift.price}</p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <p className="text-sm text-gray-500">Tồn kho</p>
                                    <p className={`text-sm font-medium ${gift.stock > 0 ? 'text-green-600' : 'text-red-600'
                                        }`}>
                                        {gift.stock} sản phẩm
                                    </p>
                                </div>
                                <div className="text-sm text-gray-500">
                                    Đã đổi: 24
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                <div className="flex space-x-2">
                                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md">
                                        <Eye className="h-4 w-4" />
                                    </button>
                                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md">
                                        <Edit className="h-4 w-4" />
                                    </button>
                                    <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                                <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-md text-sm font-medium hover:bg-blue-50">
                                    Cập nhật
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gifts;