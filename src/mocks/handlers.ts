import { http, HttpResponse, delay } from 'msw'
import data from './data/products.json'
import type { Product, ListResponse } from '../types'

let products: Product[] = JSON.parse(JSON.stringify(data))

function paginate<T>(items: T[], page:number, limit:number){
  const start = (page-1)*limit
  return items.slice(start, start+limit)
}

function sortProducts(products: Product[], sortBy: string, sortOrder: 'asc' | 'desc'): Product[] {
  return [...products].sort((a, b) => {
    let aValue: any = a[sortBy as keyof Product];
    let bValue: any = b[sortBy as keyof Product];
    
    // Handle string comparisons
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
    } else {
      return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
    }
  });
}

// Generate a new unique ID
function generateId(prefix: string = 'p'): string {
  const maxId = products.reduce((max, product) => {
    const idNum = parseInt(product.id.replace(prefix + '-', ''));
    return isNaN(idNum) ? max : Math.max(max, idNum);
  }, 0);
  return `${prefix}-${maxId + 1}`;
}

export const handlers = [
  // GET /products - List products with pagination, search, and sorting
  http.get('/products', async ({ request }) => {
    const url = new URL(request.url)
    const page = Number(url.searchParams.get('page') || 1)
    const limit = Number(url.searchParams.get('limit') || 8)
    const query = url.searchParams.get('query')?.toLowerCase() || ''
    const category = url.searchParams.get('category') || ''
    const sortBy = url.searchParams.get('sortBy') || 'name'
    const sortOrder = (url.searchParams.get('sortOrder') || 'asc') as 'asc' | 'desc'
    await delay(200)
    let list = products.filter(p => p.name.toLowerCase().includes(query))
    if (category) list = list.filter(p => p.category === category)
    list = sortProducts(list, sortBy, sortOrder);
    const body: ListResponse<Product> = { items: paginate(list, page, limit), page, limit, total: list.length }
    return HttpResponse.json(body)
  }),

  // GET /products/:id - Get a single product
  http.get('/products/:id', async ({ params }) => {
    await delay(150)
    const found = products.find(p => p.id === params.id)
    return found ? HttpResponse.json(found) : new HttpResponse(null, { status: 404 })
  }),

  // POST /products - Create a new product (admin only)
  http.post('/products', async ({ request }) => {
    await delay(300)
    const newProduct = await request.json() as Partial<Product>
    
    // Validate required fields
    if (!newProduct.name || !newProduct.price || !newProduct.category) {
      return new HttpResponse(
        JSON.stringify({ error: 'Name, price, and category are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }
    
    const product: Product = {
      id: generateId('p'),
      name: newProduct.name,
      price: newProduct.price,
      category: newProduct.category,
      inStock: newProduct.inStock !== undefined ? newProduct.inStock : true,
      description: newProduct.description
    }
    
    products.push(product)
    return HttpResponse.json(product, { status: 201 })
  }),

  // PUT /products/:id - Update a product (admin only)
  http.put('/products/:id', async ({ params, request }) => {
    await delay(300)
    const updatedProduct = await request.json() as Partial<Product>
    const index = products.findIndex(p => p.id === params.id)
    
    if (index === -1) {
      return new HttpResponse(
        JSON.stringify({ error: 'Product not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      )
    }
    
    // Update the product
    products[index] = { ...products[index], ...updatedProduct }
    return HttpResponse.json(products[index])
  }),

  // DELETE /products/:id - Delete a product (admin only)
  http.delete('/products/:id', async ({ params }) => {
    await delay(300)
    const index = products.findIndex(p => p.id === params.id)
    
    if (index === -1) {
      return new HttpResponse(
        JSON.stringify({ error: 'Product not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      )
    }
    
    products.splice(index, 1)
    return new HttpResponse(null, { status: 204 })
  })
]