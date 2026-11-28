import { Link } from 'react-router'
import type { Category } from '../types/category'

type CategoryCardProps = {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <article className="category-card">
      <Link
        className="category-card-link"
        to={`/categories/${category.slug}`}
      >
        {category.imageUrl ? (
          <div className="category-card-media">
            <img
              className="category-card-image"
              src={category.imageUrl}
              alt=""
              loading="lazy"
            />
          </div>
        ) : (
          <div
            className="category-card-placeholder"
            role="img"
            aria-label={`Image not found: ${category.name}`}
          >
            Image not found
          </div>
        )}
        <h3>{category.name}</h3>
      </Link>
    </article>
  )
}
