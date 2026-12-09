import ItemListContainer from '../components/ItemListContainer.jsx'
import { getProductos } from '../services/productos.js'

export default function Productos() {
  return (
    <>
      <h1>Productos</h1>
      <ItemListContainer fetcher={getProductos} />
    </>
  )
}
