import { useState } from 'react'
import { Async } from '../Status.jsx'
import { useAsync } from '../../hooks/useAsync.js'
import { createCupon, deleteCupon, getCupones } from '../../services/cupones.js'

export default function GestionCupones() {
  const state = useAsync(getCupones)
  const [codigo, setCodigo] = useState('')
  const [descuento, setDescuento] = useState('')
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    const code = codigo.trim().toUpperCase()
    const pct = Number(descuento)
    if (!code) return setError('El código es obligatorio.')
    if (!Number.isInteger(pct) || pct < 1 || pct > 100) return setError('El descuento debe ser un entero entre 1 y 100.')
    if (state.data?.some((c) => c.codigo === code)) return setError('Ya existe un cupón con ese código.')
    try {
      await createCupon({ codigo: code, descuento: pct })
      setCodigo('')
      setDescuento('')
      state.reload()
    } catch (err) {
      console.error(err)
      setError('No se pudo crear el cupón.')
    }
  }

  const handleDelete = async (c) => {
    if (!window.confirm(`¿Eliminar el cupón ${c.codigo}?`)) return
    try {
      await deleteCupon(c.id)
      state.reload()
    } catch (err) {
      console.error(err)
      setError('No se pudo eliminar el cupón.')
    }
  }

  return (
    <div className="split">
      <form className="form" onSubmit={handleSubmit} noValidate>
        <h2>Nuevo cupón</h2>
        <label className="form__field">
          Código
          <input value={codigo} onChange={(e) => setCodigo(e.target.value)} />
        </label>
        <label className="form__field">
          Descuento (%)
          <input type="number" min="1" max="100" value={descuento} onChange={(e) => setDescuento(e.target.value)} />
        </label>
        {error && <p className="form__error" role="alert">{error}</p>}
        <button className="btn">Crear cupón</button>
      </form>
      <section>
        <h2>Cupones</h2>
        <Async state={state}>
          {(cupones) =>
            cupones.length === 0 ? (
              <p className="status">No hay cupones.</p>
            ) : (
              <ul className="list">
                {cupones.map((c) => (
                  <li key={c.id} className="list__row">
                    <strong className="list__name">{c.codigo}</strong>
                    <span>{c.descuento}%</span>
                    <button type="button" className="btn btn--danger" onClick={() => handleDelete(c)}>Eliminar</button>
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
