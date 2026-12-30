import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../api/client'

export default function EditProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(null)
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    api.getCategories().then(setCategories).catch(() => {})
    api.getProduct(id)
      .then((p) => setForm({
        title: p.title,
        price: p.price,
        description: p.description,
        categoryId: p.category?.id || '',
        images: (p.images || []).join(', '),
      }))
      .catch((e) => setError(e.message))
  }, [id])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    const images = form.images.split(',').map((s) => s.trim()).filter(Boolean)
    const payload = {
      title: form.title.trim(),
      price: Number(form.price),
      description: form.description.trim() || 'no description',
      categoryId: Number(form.categoryId),
      images: images.length ? images : ['https://placehold.co/600x400'],
    }
    try {
      await api.updateProduct(id, payload)
      navigate(`/products/${id}`)
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  if (error) return <p className="error">{error}</p>
  if (!form) return <p>Загрузка...</p>

  return (
    <div>
      <h1>Редактировать товар #{id}</h1>
      <form onSubmit={onSubmit} className="form">
        <label>Название<input name="title" value={form.title} onChange={onChange} /></label>
        <label>Цена<input name="price" type="number" value={form.price} onChange={onChange} /></label>
        <label>Описание<textarea name="description" value={form.description} onChange={onChange} /></label>
        <label>Категория
          <select name="categoryId" value={form.categoryId} onChange={onChange}>
            <option value="">— выбери —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </label>
        <label>Картинки (через запятую)
          <input name="images" value={form.images} onChange={onChange} />
        </label>
        <button disabled={busy} type="submit">
          {busy ? 'Сохраняем...' : 'Сохранить'}
        </button>
      </form>
    </div>
  )
}