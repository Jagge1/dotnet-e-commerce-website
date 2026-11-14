import type { ReactNode } from 'react'
import Header from './Header'

type StoreLayoutProps = {
  children: ReactNode
}

export default function StoreLayout({ children }: StoreLayoutProps) {
  return (
    <>
      <Header />
      <main className="store-main">{children}</main>
    </>
  )
}