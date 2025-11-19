import { useState, useEffect, useCallback } from 'react';
import type { Product, ListResponse } from '../../types';

interface UseProductsOptions {
  query?: string;
  category?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

interface UseProductsResult {
  products: Product[];
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  setPage: (page: number) => void;
  setQuery: (query: string) => void;
  setCategory: (category: string) => void;
  setSort: (sortBy: string, sortOrder: 'asc' | 'desc') => void;
  createProduct: (product: Omit<Product, 'id'>) => Promise<Product | null>;
  updateProduct: (id: string, updates: Partial<Product>) => Promise<Product | null>;
  deleteProduct: (id: string) => Promise<boolean>;
}

export function useProducts(options: UseProductsOptions = {}): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);
  const [page, setPage] = useState<number>(options.page || 1);
  const [query, setQuery] = useState<string>(options.query || '');
  const [category, setCategory] = useState<string>(options.category || '');
  const [sortBy, setSortBy] = useState<string>(options.sortBy || 'name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>(options.sortOrder || 'asc');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: (options.limit || 8).toString(),
        ...(query && { query }),
        ...(category && { category }),
        sortBy,
        sortOrder
      });
      
      const response = await fetch(`/products?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`);
      }
      
      const data: ListResponse<Product> = await response.json();
      setProducts(data.items);
      setTotal(data.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setProducts([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [page, query, category, sortBy, sortOrder, options.limit]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // CRUD operations
  const createProduct = useCallback(async (productData: Omit<Product, 'id'>): Promise<Product | null> => {
    try {
      const response = await fetch('/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create product');
      }
      
      const newProduct: Product = await response.json();
      // Refresh the product list
      fetchProducts();
      return newProduct;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      return null;
    }
  }, [fetchProducts]);

  const updateProduct = useCallback(async (id: string, updates: Partial<Product>): Promise<Product | null> => {
    try {
      const response = await fetch(`/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update product');
      }
      
      const updatedProduct: Product = await response.json();
      // Refresh the product list
      fetchProducts();
      return updatedProduct;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      return null;
    }
  }, [fetchProducts]);

  const deleteProduct = useCallback(async (id: string): Promise<boolean> => {
    try {
      const response = await fetch(`/products/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to delete product');
      }
      
      // Refresh the product list
      fetchProducts();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      return false;
    }
  }, [fetchProducts]);

  return {
    products,
    loading,
    error,
    total,
    page,
    setPage: (newPage: number) => setPage(newPage),
    setQuery: (newQuery: string) => {
      setQuery(newQuery);
      setPage(1); // Reset to first page when query changes
    },
    setCategory: (newCategory: string) => {
      setCategory(newCategory);
      setPage(1); // Reset to first page when category changes
    },
    setSort: (newSortBy: string, newSortOrder: 'asc' | 'desc') => {
      setSortBy(newSortBy);
      setSortOrder(newSortOrder);
      setPage(1); // Reset to first page when sort changes
    },
    createProduct,
    updateProduct,
    deleteProduct
  };
}