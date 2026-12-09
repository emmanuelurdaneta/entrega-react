import { useState } from 'react'
import { useAsync } from '../hooks/useAsync.js'
import { useCarrito } from '../context/CarritoContext.jsx'
import { formatPrice } from '../utils/format.js'
import { Async } from './Status.jsx'
import ItemCount from './ItemCount.jsx'

function Item({ producto }) {
  const { agregar } = useCarrito()
  const [added, setAdded] = useState(false)

  const handleAdd = (cantidad) => {
    agregar(producto, cantidad)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <article className="card">
      {producto.oferta && <span className="badge">Oferta</span>}
      <img className="card__img" src={producto.imagen} alt={producto.nombre} loading="lazy" />
      <div className="card__body">
        <h3>{producto.nombre}</h3>
        <p className="card__price">{formatPrice(producto.precio)}</p>
        <p className="muted">Stock: {producto.stock}</p>
        {producto.stock > 0 ? <ItemCount stock={producto.stock} onAdd={handleAdd} /> : <p className="status">Sin stock</p>}
        {added && <p className="form__success" role="status">¡Agregado!</p>}
      </div>
    </article>
  )
}

// `fetcher` debe ser una función estable (definida fuera del componente): getProductos o getProductosEnOferta.
export default function ItemListContainer({ fetcher }) {
  const state = useAsync(fetcher)

  return (
    <Async state={state}>
      {(productos) =>
        productos.length === 0 ? (
          <p className="status">No hay productos para mostrar.</p>
        ) : (
          <div className="grid">
            {productos.map((p) => (
              <Item key={p.id} producto={p} />
            ))}
          </div>
        )
      }
    </Async>
  )
}
