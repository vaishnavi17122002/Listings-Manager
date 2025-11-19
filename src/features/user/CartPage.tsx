import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';

// Image URLs for specific products
const getProductImage = (name: string, category: string) => {
  const imageMap: Record<string, string> = {
    "Noise-Canceling Headphones": 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=100&h=100&q=80',
    "Ergonomic Chair": 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=100&h=100&q=80',
    "Cotton T-Shirt": 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=100&h=100&q=80',
    "LED Desk Lamp": 'https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=100&h=100&q=80',
    "Stainless Bottle": 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=100&h=100&q=80',
    "Wireless Mouse": 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=100&h=100&q=80',
    "Programming Book": "https://images.unsplash.com/photo-1544716278-6884d3bec4ea?auto=format&fit=crop&w=100&h=100&q=80",
    "Smartwatch": 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=100&h=100&q=80',
    "Denim Jacket": 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=100&h=100&q=80',
    "Coffee Grinder": 'https://images.unsplash.com/photo-1559548331-f9cb980019f0?auto=format&fit=crop&w=100&h=100&q=80',
    "Bluetooth Speaker": 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=100&h=100&q=80',
    "Notebook": 'https://images.unsplash.com/photo-1455165814004-1126a7199f9b?auto=format&fit=crop&w=100&h=100&q=80',
  };

  // Fallback to category-based images if specific product image not found
  if (imageMap[name]) {
    return imageMap[name];
  }

  // Category fallbacks
  const categoryImageMap: Record<string, string> = {
    Electronics: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=100&h=100&q=80',
    Home: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=100&h=100&q=80',
    Clothing: 'https://images.unsplash.com/photo-1521334884684-d80222895326?auto=format&fit=crop&w=100&h=100&q=80',
    Books: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=100&h=100&q=80',
  };

  return categoryImageMap[category] || 'https://images.unsplash.com/photo-1526178613552-2b45c6c302f0?auto=format&fit=crop&w=100&h=100&q=80';
};

export function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    // In a real app, this would redirect to a checkout page
    alert('Proceeding to checkout!');
    clearCart();
    navigate('/user');
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-100">
            <svg className="h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h1 className="mt-4 text-2xl font-bold text-gray-800">Your cart is empty</h1>
          <p className="mt-2 text-gray-600">Looks like you haven't added any items to your cart yet.</p>
          <div className="mt-6">
            <Link 
              to="/user" 
              className="px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="border-b border-gray-200">
              <div className="grid grid-cols-12 px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <div className="col-span-5">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>
            </div>
            
            <ul className="divide-y divide-gray-200">
              {cartItems.map((item) => (
                <li key={item.product.id} className="px-6 py-4">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-5 flex items-center">
                      <div className="flex-shrink-0 w-16 h-16 rounded-md overflow-hidden">
                        <img
                          src={getProductImage(item.product.name, item.product.category)}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{item.product.name}</div>
                        <div className="text-sm text-gray-500">{item.product.category}</div>
                      </div>
                    </div>
                    
                    <div className="col-span-2 text-center text-sm font-medium text-gray-900">
                      ₹{(item.product.price / 100).toFixed(2)}
                    </div>
                    
                    <div className="col-span-3 flex items-center justify-center">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-3 py-1 text-gray-600 hover:bg-gray-100 focus:outline-none"
                        >
                          -
                        </button>
                        <span className="px-3 py-1">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-3 py-1 text-gray-600 hover:bg-gray-100 focus:outline-none"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="ml-4 text-red-600 hover:text-red-900 focus:outline-none"
                      >
                        <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                    
                    <div className="col-span-2 text-right text-sm font-medium text-gray-900">
                      ₹{((item.product.price * item.quantity) / 100).toFixed(2)}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between text-base font-medium text-gray-900">
                <p>Subtotal</p>
                <p>₹{cartTotal.toFixed(2)}</p>
              </div>
              
              <div className="flex justify-between text-sm text-gray-600">
                <p>Shipping</p>
                <p>Free</p>
              </div>
              
              <div className="flex justify-between text-sm text-gray-600">
                <p>Taxes</p>
                <p>₹{(cartTotal * 0.18).toFixed(2)}</p>
              </div>
              
              <div className="border-t border-gray-200 pt-4 flex justify-between text-base font-medium text-gray-900">
                <p>Total</p>
                <p>₹{(cartTotal * 1.18).toFixed(2)}</p>
              </div>
            </div>
            
            <div className="mt-6">
              <button
                onClick={handleCheckout}
                className="w-full px-4 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500"
              >
                Checkout
              </button>
            </div>
            
            <div className="mt-4">
              <Link 
                to="/user" 
                className="w-full px-4 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-blue-500 block text-center"
              >
                Continue Shopping
              </Link>
            </div>
            
            <div className="mt-4">
              <button
                onClick={clearCart}
                className="w-full px-4 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-blue-500"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}