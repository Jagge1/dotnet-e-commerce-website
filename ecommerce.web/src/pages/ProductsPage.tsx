import { useParams } from 'react-router'

export default function ProductsPage() {
  const { slug } = useParams()

  return (
    <section>
      <h1>Produkter</h1>
      <p>Kategori: {slug}</p>
    </section>
  )
}
