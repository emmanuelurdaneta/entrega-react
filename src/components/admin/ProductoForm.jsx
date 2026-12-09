import { useState } from 'react'
import { createProducto, updateProducto } from '../../services/productos.js'

const empty = { nombre: '', precio: '', stock: '', imagen: '', oferta: false }

function validate(v) {
  const e = {}
  if (!v.nombre.trim()) e.nombre = 'El nombre es obligatorio.'
  if (!(Number(v.precio) > 0)) e.precio = 'El precio debe ser mayor a 0.'
  if (v.stock === '' || !Number.isInteger(Number(v.stock)) || Number(v.stock) < 0) e.stock = 'El stock debe ser un entero mayor o igual a 0.'
  try {
    const u = new URL(v.imagen, window.location.origin)
    if (!v.imagen.trim() || !/^https?:$/.test(u.protocol)) throw new Error()
  } catch {
    e.imagen = 'Ingresá una URL de imagen válida (http/https o ruta local).'
  }
  return e
}

export default function ProductoForm({ editing, onSaved, onCancel }) {
  const [values, setValues] = useState(editing ? { ...empty, ...editing } : empty)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) return

    const data = {
      nombre: values.nombre.trim(),
      precio: Number(values.precio),
      stock: Number(values.stock),
      imagen: values.imagen.trim(),
      oferta: values.oferta,
    }
    setSaving(true)
    try {
      if (editing) await updateProducto(editing.id, data)
      else await createProducto(data)
      onSaved()
    } catch (err) {
      console.error(err)
      setError('No se pudo guardar el producto. Intentá de nuevo.')
    } finally {
      setSaving(false)
    }
  }

  const field = (name, label, props = {}) => (
    <label className="form__field">
      {label}
      <input name={name} value={values[name]} onChange={handleChange} {...props} />
      {errors[name] && <span className="form__error">{errors[name]}</span>}
    </label>
  )

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h2>{editing ? 'Editar producto' : 'Nuevo producto'}</h2>
      {field('nombre', 'Nombre')}
      {field('precio', 'Precio', { type: 'number', min: 0, step: 'any' })}
      {field('stock', 'Stock', { type: 'number', min: 0, step: 1 })}
      {field('imagen', 'URL de imagen', { placeholder: 'https://…/imagen.webp' })}
      <label className="check">
        <input type="checkbox" name="oferta" checked={values.oferta} onChange={handleChange} /> Producto en oferta
      </label>
      {error && <p className="form__error" role="alert">{error}</p>}
      <div className="row">
        <button className="btn" disabled={saving}>{saving ? 'Guardando…' : 'Guardar'}</button>
        {editing && <button type="button" className="btn btn--ghost" onClick={onCancel}>Cancelar</button>}
      </div>
    </form>
  )
}
