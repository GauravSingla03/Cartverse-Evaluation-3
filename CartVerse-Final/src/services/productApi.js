import { products as localProducts } from '../data/products'

const API_URL = import.meta.env.VITE_API_URL || 'https://dummyjson.com'

function formatProduct(item) {
  const categoryNames = {
    fragrances: 'Beauty',
    skincare: 'Beauty',
    beauty: 'Beauty',
    smartphones: 'Electronics',
    laptops: 'Electronics',
    'mens-shirts': 'Fashion',
    'womens-dresses': 'Fashion',
    'womens-shoes': 'Fashion',
    'mens-shoes': 'Fashion',
    furniture: 'Home',
    'home-decoration': 'Home',
    groceries: 'Home',
    'sports-accessories': 'Sports'
  }
  const price = Math.round(item.price * 83)
  return {
    id: 1000 + item.id,
    name: item.title,
    category: categoryNames[item.category] || 'Electronics',
    price,
    oldPrice: Math.round(price * 1.2),
    rating: Number(item.rating || 4).toFixed(1) * 1,
    emoji: '🛍️',
    badge: 'API Product',
    description: item.description,
    image: item.thumbnail || item.images?.[0]
  }
}

export async function getProducts() {
  const response = await fetch(`${API_URL}/products?limit=30`)
  if (!response.ok) throw new Error('Products could not be loaded.')
  const data = await response.json()
  const result = data.products.map(formatProduct)
  sessionStorage.setItem('cartverse_api_products', JSON.stringify(result))
  return result
}

export function getAllProducts() {
  try {
    const saved = JSON.parse(localStorage.getItem('cartverse_admin_products') || '[]')
    return [...saved, ...localProducts]
  } catch {
    return localProducts
  }
}

export function saveAdminProducts(items) {
  localStorage.setItem('cartverse_admin_products', JSON.stringify(items))
}
