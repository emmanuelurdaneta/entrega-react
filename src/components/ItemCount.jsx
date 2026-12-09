import { useState } from 'react'

export default function ItemCount({ stock, onAdd }) {
  const [count, setCount] = useState(1)

  return (
    <div className="item-count">
      <div className="item-count__controls">
        <button type="button" className="btn btn--ghost" onClick={() => setCount((c) => c - 1)} disabled={count <= 1} aria-label="Restar">−</button>
        <span aria-live="polite">{count}</span>
        <button type="button" className="btn btn--ghost" onClick={() => setCount((c) => c + 1)} disabled={count >= stock} aria-label="Sumar">+</button>
      </div>
      <button type="button" className="btn" onClick={() => onAdd(count)}>
        Agregar al carrito
      </button>
    </div>
  )
}
