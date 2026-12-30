const BASE = 'https://api.escuelajs.co/api/v1'

async function request(path, options = {}) {
  const res = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  })
  const text = await res.text()
  if (!res.ok) throw new Error(`Ошибка ${res.status}: ${text}`)
  return text ? JSON.parse(text) : null
}

export const api = {
  getProducts: (params = {}) => {
    const qs = new URLSearchParams()
    Object.entries(params).forEach(([k, v]) => {
      if (v !== '' && v !== null && v !== undefined) qs.set(k, v)
    })
    return request(`/products?${qs.toString()}`)
  },
  getProduct: (id) => request(`/products/${id}`),
  getCategories: () => request('/categories'),
  createProduct: (data) =>
    request('/products/', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (id, data) =>
    request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE' }),
}