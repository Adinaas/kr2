import { useEffect, useState } from 'react'
import { api } from '../api/client'
import { useFavorites } from '../store/favorites'
import ProductCard from '../components/ProductCard'

export default function FavoritesPage() {
  const ids = useFavorites((s) => s.ids)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (ids.length === 0) { setProducts([]); return }
    setLoading(true)
    Promise.all(ids.map((id) => api.getProduct(id).catch(() => null)))
      .then((arr) => setProducts(arr.filter(Boolean)))
      .finally(() => setLoading(false))
  }, [ids])

  return (
    <div>
      <h1>Избранное</h1>
      {ids.length === 0 && <p>Пока ничего не добавлено.</p>}
      {loading && <p>Загрузка...</p>}
      <div className="grid">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}