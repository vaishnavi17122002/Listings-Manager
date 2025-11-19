import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useProduct } from '../products/useProduct';
import { useCart } from '../../contexts/CartContext';

// Image URLs for specific products
const getProductImage = (name: string, category: string) => {
  const imageMap: Record<string, string> = {
    "Noise-Canceling Headphones": 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&h=400&q=80',
    "Ergonomic Chair": 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&h=400&q=80',
    "Cotton T-Shirt": 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&h=400&q=80',
    "LED Desk Lamp": 'https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=600&h=400&q=80',
    "Stainless Bottle": 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&h=400&q=80',
    "Wireless Mouse": 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&h=400&q=80',
    "Programming Book": 'https://images.unsplash.com/photo-1544716278-6884d3bec4ea?auto=format&fit=crop&w=600&h=400&q=80',
    "Smartwatch": 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&h=400&q=80',
    "Denim Jacket": 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&h=400&q=80',
    "Coffee Grinder": 'https://images.unsplash.com/photo-1559548331-f9cb980019f0?auto=format&fit=crop&w=600&h=400&q=80',
    "Bluetooth Speaker": 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&h=400&q=80',
    "Notebook": 'https://images.unsplash.com/photo-1455165814004-1126a7199f9b?auto=format&fit=crop&w=600&h=400&q=80'
  };
  
  // Fallback to category-based images if specific product image not found
  if (imageMap[name]) {
    return imageMap[name];
  }
  
  // Category fallbacks
  const categoryImageMap: Record<string, string> = {
    Electronics: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&h=400&q=80',
    Home: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=600&h=400&q=80',
    Clothing: 'https://images.unsplash.com/photo-1521334884684-d80222895326?auto=format&fit=crop&w=600&h=400&q=80',
    Books: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&h=400&q=80',
  };
  
  return categoryImageMap[category] || 'https://images.unsplash.com/photo-1526178613552-2b45c6c302f0?auto=format&fit=crop&w=600&h=400&q=80';
};

// Product image component with loading states
const ProductImage = ({ name, category }: { name: string; category: string }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  const imageUrl = getProductImage(name, category);
  
  return (
    <div className="w-full h-80 relative rounded-2xl overflow-hidden">
      {!imageLoaded && !imageError && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
          </svg>
        </div>
      )}
      
      {imageError ? (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
          <div className="text-center">
            <svg className="w-12 h-12 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            <span className="text-sm font-medium text-gray-500 mt-2 block">{category}</span>
          </div>
        </div>
      ) : (
        <img
          src={imageUrl}
          alt={name}
          className={`w-full h-full object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
        />
      )}
    </div>
  );
};

export function UserProductDetails() {
  const { id } = useParams<{ id: string }>();
  const { product, loading, error, fetchProduct } = useProduct();
  const [notFound, setNotFound] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      fetchProduct(id).catch(() => setNotFound(true));
    }
  }, [id, fetchProduct]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      // Show success message or redirect to cart
      navigate('/user/cart');
    }
  };

  if (notFound) {
    return (
      <article aria-labelledby="product-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center" role="alert">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100">
            <svg className="h-8 w-8 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 id="product-heading" className="mt-4 text-2xl font-bold text-gray-800">Product Not Found</h1>
          <p className="mt-2 text-gray-600">The product you're looking for doesn't exist or has been removed.</p>
          <div className="mt-6">
            <Link 
              to="/user" 
              className="px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500"
            >
              ← Back to Products
            </Link>
          </div>
        </div>
      </article>
    );
  }

  if (error) {
    return (
      <article aria-labelledby="product-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center" role="alert">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100">
            <svg className="h-8 w-8 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 id="product-heading" className="mt-4 text-2xl font-bold text-gray-800">Error Loading Product</h1>
          <p className="mt-2 text-gray-600">There was an issue loading the product details. Please try again.</p>
          <div className="mt-6 flex justify-center gap-3">
            <button 
              onClick={() => id && fetchProduct(id)} 
              className="px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500"
            >
              Retry
            </button>
            <Link 
              to="/user" 
              className="px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-blue-500"
            >
              ← Back to Products
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article aria-labelledby="product-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {loading ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center" aria-live="polite">
          <div className="flex justify-center">
            <svg className="animate-spin h-12 w-12 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <p className="mt-4 text-gray-600 font-medium">Loading product details...</p>
        </div>
      ) : product ? (
        <>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2">
                  <ProductImage name={product.name} category={product.category} />
                </div>
                
                <div className="md:w-1/2">
                  <div className="mb-6">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">{
                    product.category}</span>
                    <h1 id="product-heading" className="text-3xl font-bold text-gray-800 mt-2 mb-4">{product.name}</h1>
                    
                    <div className="flex items-center mb-4">
                      <h2 className="text-3xl font-bold text-blue-600">₹{(product.price / 100).toFixed(2)}</h2>
                      <span className={`ml-4 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${product.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {product.inStock ? (
                          <span className="flex items-center">
                            <svg className="h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            In Stock
                          </span>
                        ) : (
                          <span className="flex items-center">
                            <svg className="h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                            Out of Stock
                          </span>
                        )}
                      </span>
                    </div>
                    
                    <div className="mt-8">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">Product Description</h3>
                      {product.description ? (
                        <p className="text-gray-600 leading-relaxed">{product.description}</p>
                      ) : (
                        <p className="text-gray-500 italic">No description available for this product.</p>
                      )}
                    </div>
                    
                    <div className="mt-8">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">Delivery Information</h3>
                      <p className="text-gray-600 leading-relaxed">
                        Free delivery across India. Estimated delivery within 2-5 business days.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-3 pt-4">
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 focus:outline-none"
                        disabled={!product.inStock}
                      >
                        -
                      </button>
                      <span className="px-4 py-2">{quantity}</span>
                      <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 focus:outline-none"
                        disabled={!product.inStock}
                      >
                        +
                      </button>
                    </div>
                    <button 
                      onClick={handleAddToCart}
                      disabled={!product.inStock}
                      className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 flex-1 min-w-[150px] ${
                        product.inStock
                          ? 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 flex flex-wrap gap-3">
            <Link 
              to="/user" 
              className="px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-blue-500 flex items-center"
            >
              <svg className="h-5 w-5 mr-2 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Back to Products
            </Link>
          </div>
        </>
      ) : null}
    </article>
  );
}