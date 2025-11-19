import React from 'react';

export const CategoriesPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Product Categories</h1>
        <p className="mt-2 text-gray-600">Manage your product categories for the Indian market</p>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">All Categories</h2>
          <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors">
            Add Category
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { id: 1, name: "Electronics", products: 120 },
            { id: 2, name: "Fashion", products: 245 },
            { id: 3, name: "Home & Kitchen", products: 98 },
            { id: 4, name: "Beauty & Health", products: 76 },
            { id: 5, name: "Books & Stationery", products: 54 },
            { id: 6, name: "Sports & Fitness", products: 32 }
          ].map((category) => (
            <div key={category.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                <div className="ml-4">
                  <h3 className="font-medium text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{category.products} products</p>
                  <div className="flex space-x-2 mt-3">
                    <button className="text-primary-600 hover:text-primary-800 text-sm font-medium">
                      Edit
                    </button>
                    <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};