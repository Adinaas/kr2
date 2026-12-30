import { Link } from 'react-router-dom'
import { useFavorites } from '../store/favorites'
import { useCart } from '../store/cart'

export default function ProductCard({ product }) {
  const ids = useFavorites((s) => s.ids)
  const toggle = useFavorites((s) => s.toggle)
  const add = useCart((s) => s.add)
  const isFav = ids.includes(product.id)
  const image = product.images?.[0] || 'https://placehold.co/300x200?text=no+image'

  return (
    <div className="card">
      <Link to={`/products/${product.id}`}>
        <img src={image} alt={product.title} />
        <h3>{product.title}</h3>
      </Link>
      <p className="price">${product.price}</p>
      <p className="cat">{product.category?.name}</p>
      <div className="actions">
        <button onClick={() => toggle(product.id)}>
          {isFav ? 'В избранном' : 'В избранное'}
        </button>
        <button onClick={() => add(product)}>+ В корзину</button>
      </div>
    </div>
  )
}