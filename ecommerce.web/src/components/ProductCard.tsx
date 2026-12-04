import { useState } from 'react'
import type { Product } from '../types/product'

type ProductCardProps = {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null)
  const showImage = product.imageUrl && failedImageUrl !== product.imageUrl

  return (
    <article className="product-card">
      {showImage ? (
        <img
          className="product-card-image"
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          onError={() => setFailedImageUrl(product.imageUrl)}
        />
      ) : (
        <div
          className="product-card-placeholder"
          role="img"
          aria-label={`Image not found: ${product.name}`}
        >
          Image not found
        </div>
      )}
      <h2 className="product-card-title">{product.name}</h2>
      <p>
        {product.price.toLocaleString('sv-SE', {
          style: 'currency',
          currency: 'SEK',
        })}
      </p>
    </article>
  )
}
