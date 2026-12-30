import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { api } from '../api/client'
import { useFavorites } from '../store/favorites'
import { useCart } from '../store/cart'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const ids = useFavorites((s) => s.ids)
  const toggle = useFavorites((s) => s.toggle)
  const add = useCart((s) => s.add)

  useEffect(() => {
    setLoading(true)
    setError(null)
    api.getProduct(id)
      .then(setProduct)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p>Загрузка...</p>
  if (error) return <p className="error">{error}</p>
  if (!product) return null

  const isFav = ids.includes(product.id)
  const canEdit = product.title.toLowerCase().includes('mustafaeva')
  const handleDelete = async () => {
    if (!window.confirm('Удалить?')) return
  }

  return (
    <div className="product-page">
      <Link to="/">← В каталог</Link>
      <h1>{product.title}</h1>
      <div className="gallery">
        {product.images?.map((src, i) => (
          <img key={i} src={src} alt={`${product.title} ${i}`} />
        ))}
      </div>
      <p className="price">${product.price}</p>
      <p>{product.description}</p>
      <p>Категория: {product.category?.name}</p>
      <div className="actions">
        <button onClick={() => toggle(product.id)}>
          {isFav ? 'Убрать из избранного' : 'В избранное'}
        </button>
        <button onClick={() => add(product)}>+ В корзину</button>
        {canEdit && (
          <>
            <Link to={`/products/${product.id}/edit`} className="btn">
              Редактировать
            </Link>
            <button onClick={handleDelete} className="danger">Удалить</button>
          </>
        )}
      </div>
    </div>
  )
}