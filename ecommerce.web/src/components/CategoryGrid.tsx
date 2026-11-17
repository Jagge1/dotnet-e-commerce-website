import CategoryCard from './CategoryCard'
import type { Category } from '../types/category'
import '../styles/categoryGrid.css'

type CategoryGridProps = {
  categories: Category[]
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <section aria-labelledby="categories-heading">
      <h2 id="categories-heading">Kategorier</h2>

      <ul className="category-grid">
        {categories.map(category => (
          <li key={category.slug}>
            <CategoryCard category={category} />
          </li>
        ))}
      </ul>
    </section>
  )
}
