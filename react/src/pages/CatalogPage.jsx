import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { api } from '../api/client'
import ProductCard from '../components/ProductCard'

const LIMIT = 12

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const title = searchParams.get('title') || ''
  const categoryId = searchParams.get('categoryId') || ''
  const priceMin = searchParams.get('price_min') || ''
  const priceMax = searchParams.get('price_max') || ''
  const sort = searchParams.get('sort') || ''
  const page = Number(searchParams.get('page') || 1)

  useEffect(() => {
    api.getCategories().then(setCategories).catch(() => {})
  }, [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    const offset = (page - 1) * LIMIT
    api.getProducts({
      offset,
      limit: LIMIT,
      title: title || undefined,
      categoryId: categoryId || undefined,
      price_min: priceMin || undefined,
      price_max: priceMax || undefined,
    })
      .then((data) => { if (!cancelled) setProducts(Array.isArray(data) ? data : []) })
      .catch((e) => { if (!cancelled) { setError(e.message); setProducts([]) } })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [title, categoryId, priceMin, priceMax, page])

  const sorted = [...products].sort((a, b) => {
    if (sort === 'price_asc') return a.price - b.price
    if (sort === 'price_desc') return b.price - a.price
    if (sort === 'title_asc') return a.title.localeCompare(b.title)
    if (sort === 'title_desc') return b.title.localeCompare(a.title)
    return 0
  })

  const isLastPage = products.length < LIMIT

  const updateParams = (patch, resetPage = true) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(patch).forEach(([k, v]) => {
      if (v === '' || v === null || v === undefined) next.delete(k)
      else next.set(k, v)
    })
    if (resetPage) next.delete('page')
    setSearchParams(next)
  }

  return (
    <div>
      <h1>Каталог</h1>

      <div className="filters">
        <input
          placeholder="Поиск по названию"
          value={title}
          onChange={(e) => updateParams({ title: e.target.value })}
        />
        <select value={categoryId}
          onChange={(e) => updateParams({ categoryId: e.target.value })}>
          <option value="">Все категории</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <input type="number" placeholder="Цена от" value={priceMin}
          onChange={(e) => updateParams({ price_min: e.target.value })} />
        <input type="number" placeholder="Цена до" value={priceMax}
          onChange={(e) => updateParams({ price_max: e.target.value })} />
        <select value={sort}
          onChange={(e) => updateParams({ sort: e.target.value })}>
          <option value="">Без сортировки</option>
          <option value="price_asc">Цена ↑</option>
          <option value="price_desc">Цена ↓</option>
          <option value="title_asc">Название A→Я</option>
          <option value="title_desc">Название Я→A</option>
        </select>
      </div>

      {loading && <p>Загрузка...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && sorted.length === 0 && (
        <p>Товаров не найдено. Попробуй изменить фильтры.</p>
      )}

      <div className="grid">
        {sorted.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

      <div className="pagination">
        <button disabled={page <= 1}
          onClick={() => updateParams({ page: page - 1 }, false)}>
          ← Назад
        </button>
        <span>Страница {page}</span>
        <button disabled={isLastPage}
          onClick={() => updateParams({ page: page + 1 }, false)}>
          Вперёд →
        </button>
      </div>
    </div>
  )
}