import { Routes, Route } from 'react-router'
import StoreLayout from './layout/StoreLayout'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StoreLayout />}>
        <Route index element={<HomePage />} />
        <Route path="categories/:slug" element={<ProductsPage />} />
      </Route>
    </Routes>
  )
}
