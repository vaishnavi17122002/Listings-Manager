import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../products/useProducts';

// Image URLs for specific products
const getProductImage = (name: string, category: string) => {
  const imageMap: Record<string, string> = {
    "Noise-Canceling Headphones": 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=40&h=40&q=80',
    "Ergonomic Chair": 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=40&h=40&q=80',
    "Cotton T-Shirt": 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=40&h=40&q=80',
    "LED Desk Lamp": 'https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=40&h=40&q=80',
    "Stainless Bottle": 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=40&h=40&q=80',
    "Wireless Mouse": 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=40&h=40&q=80',
    "Programming Book": "https://images.unsplash.com/photo-1544716278-6884d3bec4ea?auto=format&fit=crop&w=40&h=40&q=80",
    "Smartwatch": 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=40&h=40&q=80',
    "Denim Jacket": 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=40&h=40&q=80',
    "Coffee Grinder": 'https://images.unsplash.com/photo-1559548331-f9cb980019f0?auto=format&fit=crop&w=40&h=40&q=80',
    "Bluetooth Speaker": 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=40&h=40&q=80',
    "Notebook": 'https://images.unsplash.com/photo-1455165814004-1126a7199f9b?auto=format&fit=crop&w=40&h=40&q=80',
  };

  // Fallback to category-based images if specific product image not found
  if (imageMap[name]) {
    return imageMap[name];
  }

  // Category fallbacks
  const categoryImageMap: Record<string, string> = {
    Electronics: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=40&h=40&q=80',
    Home: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=40&h=40&q=80',
    Clothing: 'https://images.unsplash.com/photo-1521334884684-d80222895326?auto=format&fit=crop&w=40&h=40&q=80',
    Books: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=40&h=40&q=80',
  };

  return categoryImageMap[category] || 'https://images.unsplash.com/photo-1526178613552-2b45c6c302f0?auto=format&fit=crop&w=40&h=40&q=80';
};

export function AdminProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  
  const { products, loading, error, total, page, setPage, setQuery, setCategory, deleteProduct } = useProducts({
    query: searchQuery,
    category: selectedCategory,
    page: currentPage,
    limit: 10
  });

  // Get unique categories for filter dropdown
  const categories = ['All', ...Array.from(new Set(products.map(product => product.category)))];

  // Handle search form submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(searchQuery);
    setCurrentPage(1);
  };

  // Handle category change
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category === 'All' ? '' : category);
    setCategory(category === 'All' ? '' : category);
    setCurrentPage(1);
  };

  // Calculate total pages
  const totalPages = Math.ceil(total / 10);

  // Handle page change
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      setPage(newPage);
    }
  };

  // Handle product deletion
  const handleDeleteProduct = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) {
      const success = await deleteProduct(id);
      if (!success) {
        alert('Failed to delete product. Please try again.');
      }
    }
  };

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Manage Products</h1>
          <Link 
            to="/admin/products/new" 
            className="px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500"
          >
            Add Product
          </Link>
        </div>
        
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center" role="alert">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
            <svg className="h-6 w-6 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="mt-4 text-lg font-medium text-red-800">Error loading products</h3>
          <p className="mt-2 text-red-700">{error}</p>
          <div className="mt-6">
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Manage Products</h1>
        <Link 
          to="/admin/products/new" 
          className="px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500"
        >
          Add Product
        </Link>
      </div>

      {/* Toolbar with search and filter */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-grow">
            <label htmlFor="search-input" className="block text-sm font-medium text-gray-700 mb-1">Search products:</label>
            <div className="relative rounded-lg shadow-sm">
              <input
                id="search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name..."
                aria-label="Search products by name"
                className="block w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
          <div className="self-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 w-full md:w-auto"
            >
              Search
            </button>
          </div>
        </form>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-grow">
            <label htmlFor="category-filter" className="block text-sm font-medium text-gray-700 mb-1">Category:</label>
            <select
              id="category-filter"
              value={selectedCategory || 'All'}
              onChange={(e) => handleCategoryChange(e.target.value)}
              aria-label="Filter by category"
              className="block w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center" aria-live="polite">
          <div className="flex justify-center">
            <svg className="animate-spin h-10 w-10 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <p className="mt-4 text-gray-600 font-medium">Loading products...</p>
        </div>
      ) : total === 0 ? (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-12 text-center" aria-live="polite">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-amber-100">
            <svg className="h-6 w-6 text-amber-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="mt-4 text-lg font-medium text-amber-800">No products found</h3>
          <p className="mt-2 text-amber-700">No products match your current search criteria.</p>
          <div className="mt-6">
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('');
                setQuery('');
                setCategory('');
              }}
              className="px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-blue-500"
            >
              Clear filters
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Products table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 rounded-md overflow-hidden">
                            <img
                              src={getProductImage(product.name, product.category)}
                              alt={product.name}
                              className="h-10 w-10 object-cover"
                            />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{product.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{product.category}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ₹{(product.price / 100).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          product.inStock 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {product.inStock ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link 
                          to={`/admin/products/${product.id}/edit`} 
                          className="text-blue-600 hover:text-blue-900 mr-4"
                        >
                          Edit
                        </Link>
                        <button 
                          onClick={() => handleDeleteProduct(product.id, product.name)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <nav className="flex items-center justify-between border-t border-gray-200 px-4 sm:px-0 py-6" aria-label="Pagination">
              <div className="-mt-px w-0 flex-1 flex">
                <button
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                  aria-label="Previous page"
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-blue-500 flex items-center ${page === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <svg className="mr-2 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                  </svg>
                  Previous
                </button>
              </div>

              <div className="hidden md:-mt-px md:flex">
                <span className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700">
                  Page <span className="font-bold mx-1">{page}</span> of <span className="font-bold mx-1">{totalPages}</span>
                </span>
              </div>

              <div className="-mt-px w-0 flex-1 flex justify-end">
                <button
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages}
                  aria-label="Next page"
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-blue-500 flex items-center ${page === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  Next
                  <svg className="ml-2 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </nav>
          </div>
        </>
      )}
    </div>
  );
}