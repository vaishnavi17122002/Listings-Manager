export type Product = {
  id: string
  name: string
  price: number
  category: string
  inStock: boolean
  description?: string
}

export type User = {
  id: string
  name: string
  email: string
  password: string
  role: 'admin' | 'user'
}

export type CartItem = {
  product: Product
  quantity: number
}

export type ListResponse<T> = {
  items: T[]
  page: number
  limit: number
  total: number
}
