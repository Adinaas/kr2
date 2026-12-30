import { useCart } from '../store/cart'

export default function CartPage() {
  const items = useCart((s) => s.items)
  const remove = useCart((s) => s.remove)
  const clear = useCart((s) => s.clear)
  const total = items.reduce((sum, x) => sum + x.price * x.qty, 0)

  return (
    <div>
      <h1>Корзина</h1>
      {items.length === 0 && <p>Корзина пуста</p>}
      {items.length > 0 && (
        <>
          <ul className="cart-list">
            {items.map((x) => (
              <li key={x.id}>
                {x.image && <img src={x.image} alt={x.title} width="60" />}
                <span>{x.title}</span>
                <span>${x.price} × {x.qty}</span>
                <button onClick={() => remove(x.id)}>Убрать</button>
              </li>
            ))}
          </ul>
          <p><strong>Итого: ${total.toFixed(2)}</strong></p>
          <button onClick={clear}>Очистить корзину</button>
        </>
      )}
    </div>
  )
}