import ItemListContainer from '../components/ItemListContainer.jsx'
import { getProductosEnOferta } from '../services/productos.js'

export default function Inicio() {
  return (
    <>
      <section className="hero">
        <h1>Bienvenido a Nova Shop</h1>
        <p>Tecnología y accesorios al mejor precio.</p>
      </section>
      <h2>Productos en oferta</h2>
      <ItemListContainer fetcher={getProductosEnOferta} />
    </>
  )
}
