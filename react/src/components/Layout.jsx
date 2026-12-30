import { Link, Outlet } from 'react-router-dom'
import { useFavorites } from '../store/favorites'
import { useCart } from '../store/cart'

export default function Layout() {
  const favCount = useFavorites((s) => s.ids.length)
  const cartCount = useCart((s) => s.items.reduce((a, b) => a + b.qty, 0))

  return (
    <div>
      <header className="topbar">
        <Link to="/" className="brand">Мини-маркетплейс</Link>
        <nav>
          <Link to="/products/new">+ Создать товар</Link>
          <Link to="/favorites">Избранное ({favCount})</Link>
          <Link to="/cart">Корзина ({cartCount})</Link>
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </div>
  )
}