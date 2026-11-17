import type { Category } from '../types/category'

type CategoryCardProps = {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <article className="category-card">
      {category.imageUrl ? (
        <img
          className="category-card-image"
          src={category.imageUrl}
          alt=""
          loading="lazy"
        />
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
    </article>
  )
}
