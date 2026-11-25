import { Outlet } from 'react-router'
import Header from './Header'

export default function StoreLayout() {
  return (
    <>
      <Header />
      <main className="store-main">
        <Outlet />
      </main>
    </>
  )
}