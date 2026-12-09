import { crud } from './provider.js'

const productos = crud('productos')

export const getProductos = () => productos.list()
export const getProductosEnOferta = () => productos.list({ oferta: true })
export const createProducto = productos.create
export const updateProducto = productos.update
export const deleteProducto = productos.remove
