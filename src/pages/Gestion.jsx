import { useState } from 'react'
import GestionProductos from '../components/admin/GestionProductos.jsx'
import GestionCupones from '../components/admin/GestionCupones.jsx'

export default function Gestion() {
  const [tab, setTab] = useState('productos')

  return (
    <>
      <h1>Gestión</h1>
      <div className="tabs" role="tablist">
        {['productos', 'cupones'].map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className={`tabs__tab${tab === t ? ' is-active' : ''}`} onClick={() => setTab(t)}>
            {t === 'productos' ? 'Productos' : 'Cupones'}
          </button>
        ))}
      </div>
      {tab === 'productos' ? <GestionProductos /> : <GestionCupones />}
    </>
  )
}
