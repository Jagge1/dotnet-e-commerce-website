import { Search, ShoppingCart, UserRound } from 'lucide-react'
import logo from '../assets/Möbelo-logo.png'
import { Link } from 'react-router'
import '../styles/header.css'
export default function Header() {
  return (
    <header className="store-header">
      <div className="store-header-inner">
        <Link className="store-brand" to="/" aria-label="Möbelo – startsida">
          <img src={logo} alt="Möbelo" width={120} />
        </Link>
        <form className="header-search" role="search" action="/products" method="get">
          <label className="visually-hidden" htmlFor="product-search">
            Sök efter produkter
          </label>
          <input
            id="product-search"
            name="search"
            type="search"
            placeholder="Vad letar du efter?"
          />
          <button type="submit" aria-label="Sök">
            <Search strokeWidth={1.7} aria-hidden="true" />
          </button>
        </form>

        <nav className="header-actions" aria-label="Konto och varukorg">
          <a className="header-action" href="/login">
            <UserRound strokeWidth={1.7} aria-hidden="true" />
            <span>Logga in</span>
          </a>
          <a className="header-action" href="/cart">
            <ShoppingCart strokeWidth={1.7} aria-hidden="true" />
            <span>Varukorg</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
