import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api/client'

const EMPTY = { title: '', price: '', description: '', categoryId: '', images: '' }

export default function CreateProductPage() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    api.getCategories().then(setCategories).catch(() => {})
  }, [])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!form.title.trim() || !form.price || !form.categoryId) {
      setError('Заполни название, цену и категорию')
      return
    }
    
    const images = form.images.split(',').map((s) => s.trim()).filter(Boolean)
    const payload = {
      title: form.title.trim(),
      price: Number(form.price),
      description: form.description.trim() || 'no description',
      categoryId: Number(form.categoryId),
      images: images.length ? images : ['https://placehold.co/600x400'],
    }
    setBusy(true)
    try {
      const created = await api.createProduct(payload)
      navigate(`/products/${created.id}`)
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <h1>Создать товар</h1>
      <form onSubmit={onSubmit} className="form">
        <label>
          Название 
          <input 
            name="title" 
            value={form.title} 
            onChange={onChange}
            placeholder="Например, Mustafaeva Blue Shirt" 
        />
        </label>
        <label>Цена
          <input name="price" type="number" value={form.price} onChange={onChange} />
        </label>
        <label>Описание
          <textarea name="description" value={form.description} onChange={onChange} />
        </label>
        <label>Категория
          <select name="categoryId" value={form.categoryId} onChange={onChange}>
            <option value="">— выбери —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </label>
        <label>Ссылки на картинки (через запятую)
          <input name="images" value={form.images} onChange={onChange} />
        </label>
        {error && <p className="error">{error}</p>}
        <button disabled={busy} type="submit">
          {busy ? 'Создаём...' : 'Создать'}
        </button>
      </form>
    </div>
  )
}