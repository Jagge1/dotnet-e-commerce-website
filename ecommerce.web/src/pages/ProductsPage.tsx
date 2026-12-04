import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { getProducts } from '../api/products'
import type { Product } from '../types/product'
import ProductCard from '../components/ProductCard'
import '../styles/products.css'

const categoryNames: Record<string, string> = {
  sovrum: 'Sovrum',
  badrum: 'Badrum',
  kontor: 'Kontor',
  vardagsrum: 'Vardagsrum',
  matrum: 'Matrum',
  forvaring: 'Förvaring',
}

export default function ProductsPage() {
  const { slug } = useParams()

  return (
    <section>
      <h1 className="products-title">{categoryNames[slug ?? ''] ?? slug}</h1>
      {slug ? (
        <CategoryProducts key={slug} category={slug} />
      ) : (
        <p role="alert">Category is missing.</p>
      )}
    </section>
  )
}

function CategoryProducts({ category }: { category: string }) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    async function loadProducts() {
      try {
        const result = await getProducts(category)

        if (!ignore) {
          setProducts(result)
        }
      } catch {
        if (!ignore) {
          setError('Could not fetch products.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadProducts()

    return () => {
      ignore = true
    }
  }, [category])

  if (loading) {
    return <p role="status">Laddar produkter...</p>
  }

  if (error) {
    return <p role="alert">{error}</p>
  }

  if (products.length === 0) {
    return <p>No products found.</p>
  }

  return (
    <ul className="product-grid">
      {products.map(product => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}
