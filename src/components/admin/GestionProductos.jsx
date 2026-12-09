import { useState } from 'react'
import { Async } from '../Status.jsx'
import { useAsync } from '../../hooks/useAsync.js'
import { deleteProducto, getProductos } from '../../services/productos.js'
import { formatPrice } from '../../utils/format.js'
import ProductoForm from './ProductoForm.jsx'

export default function GestionProductos() {
  const state = useAsync(getProductos)
  const [editing, setEditing] = useState(null)
  const [formKey, setFormKey] = useState(0)
  const [error, setError] = useState(null)

  const saved = () => {
    setEditing(null)
    setFormKey((k) => k + 1)
    state.reload()
  }

  const handleDelete = async (p) => {
    if (!window.confirm(`¿Eliminar "${p.nombre}"?`)) return
    setError(null)
    try {
      await deleteProducto(p.id)
      state.reload()
    } catch (err) {
      console.error(err)
      setError('No se pudo eliminar el producto.')
    }
  }

  return (
    <div className="split">
      <ProductoForm key={editing?.id ?? `new-${formKey}`} editing={editing} onSaved={saved} onCancel={() => setEditing(null)} />
      <section>
        <h2>Lista de productos</h2>
        {error && <p className="form__error" role="alert">{error}</p>}
        <Async state={state}>
          {(productos) =>
            productos.length === 0 ? (
              <p className="status">No hay productos cargados.</p>
            ) : (
              <ul className="list">
                {productos.map((p) => (
                  <li key={p.id} className="list__row">
                    <span className="list__name">{p.nombre}{p.oferta && <span className="badge badge--inline">Oferta</span>}</span>
                    <span>{formatPrice(p.precio)}</span>
                    <span className="muted">Stock {p.stock}</span>
                    <button type="button" className="btn btn--ghost" onClick={() => setEditing(p)}>Editar</button>
                    <button type="button" className="btn btn--danger" onClick={() => handleDelete(p)}>Eliminar</button>
                  </li>
                ))}
              </ul>
            )
          }
        </Async>
      </section>
    </div>
  )
}
