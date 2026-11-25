import { Routes, Route } from 'react-router'
import StoreLayout from './layout/StoreLayout'
import HomePage from './pages/HomePage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StoreLayout />}>
        <Route index element={<HomePage />} />
      </Route>
    </Routes>
  )
}