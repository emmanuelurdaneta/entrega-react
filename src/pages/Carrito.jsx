import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCarrito } from '../context/CarritoContext.jsx'
import { findCupon } from '../services/cupones.js'
import { formatPrice } from '../utils/format.js'

export default function Carrito() {
  const { items, eliminar, vaciar, subtotal } = useCarrito()
  const [codigo, setCodigo] = useState('')
  const [cupon, setCupon] = useState(null)
  const [msg, setMsg] = useState(null)

  const aplicarCupon = async (e) => {
    e.preventDefault()
    const code = codigo.trim().toUpperCase()
    if (!code) return setMsg({ error: true, text: 'Ingresá un código.' })
    try {
      const found = await findCupon(code)
      setCupon(found)
      setMsg(found ? { text: `Cupón aplicado: ${found.descuento}% de descuento.` } : { error: true, text: 'El cupón no existe.' })
    } catch (err) {
      console.error(err)
      setMsg({ error: true, text: 'No se pudo validar el cupón. Intentá de nuevo.' })
    }
  }

  if (items.length === 0) {
    return (
      <section className="status">
        <h1>Tu carrito está vacío</h1>
        <Link to="/productos">Ver productos</Link>
      </section>
    )
  }

  const descuento = cupon ? Math.round((subtotal * cupon.descuento) / 100) : 0

  return (
    <>
      <h1>Carrito</h1>
      <ul className="cart">
        {items.map((i) => (
          <li key={i.id} className="cart__row">
            <img src={i.imagen} alt="" className="cart__img" />
            <span className="cart__name">{i.nombre}</span>
            <span>{i.cantidad} × {formatPrice(i.precio)}</span>
            <strong>{formatPrice(i.cantidad * i.precio)}</strong>
            <button type="button" className="btn btn--danger" onClick={() => eliminar(i.id)}>Eliminar</button>
          </li>
        ))}
      </ul>

      <form className="row" onSubmit={aplicarCupon}>
        <input value={codigo} onChange={(e) => setCodigo(e.target.value)} placeholder="Código de cupón" aria-label="Código de cupón" />
        <button className="btn btn--ghost">Aplicar</button>
      </form>
      {msg && <p className={msg.error ? 'form__error' : 'form__success'}>{msg.text}</p>}

      <div className="cart__total">
        <p>Subtotal: {formatPrice(subtotal)}</p>
        {cupon && <p>Descuento: −{formatPrice(descuento)}</p>}
        <h2>Total: {formatPrice(subtotal - descuento)}</h2>
        <button type="button" className="btn btn--danger" onClick={vaciar}>Vaciar carrito</button>
      </div>
    </>
  )
}
