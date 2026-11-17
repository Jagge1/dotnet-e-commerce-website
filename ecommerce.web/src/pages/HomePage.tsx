import HeroSection from '../layout/HeroSection'
import CategoryGrid from '../components/CategoryGrid'
import type { Category } from '../types/category'
import bedroomImage from '../assets/bedroom-category.png'
import bathroomImage from '../assets/bathroom-category.png'
import officeImage from '../assets/office-category.png'
import livingRoomImage from '../assets/livingRoom-category.png'

const categories: Category[] = [
  { name: 'Sovrum', slug: 'sovrum', imageUrl: bedroomImage },
  { name: 'Badrum', slug: 'badrum', imageUrl: bathroomImage },
  { name: 'Kontor', slug: 'kontor', imageUrl: officeImage },
  { name: 'Vardagsrum', slug: 'vardagsrum', imageUrl: livingRoomImage },
  { name: 'Matrum', slug: 'matrum' },
  { name: 'Förvaring', slug: 'forvaring' },
]

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryGrid categories={categories} />
    </>
  )
}
