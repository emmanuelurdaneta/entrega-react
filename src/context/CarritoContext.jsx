import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CarritoContext = createContext(null)
const KEY = 'carrito'

export function CarritoProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) ?? []
    } catch {
      return []
    }
  })

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(items)), [items])

  const value = useMemo(() => {
    const agregar = (p, cantidad) =>
      setItems((prev) => {
        const actual = prev.find((i) => i.id === p.id)
        const item = {
          id: p.id,
          nombre: p.nombre,
          precio: p.precio,
          imagen: p.imagen,
          stock: p.stock,
          cantidad: Math.min((actual?.cantidad ?? 0) + cantidad, p.stock),
        }
        return actual ? prev.map((i) => (i.id === p.id ? item : i)) : [...prev, item]
      })

    return {
      items,
      agregar,
      eliminar: (id) => setItems((prev) => prev.filter((i) => i.id !== id)),
      vaciar: () => setItems([]),
      cantidadTotal: items.reduce((s, i) => s + i.cantidad, 0),
      subtotal: items.reduce((s, i) => s + i.cantidad * i.precio, 0),
    }
  }, [items])

  return <CarritoContext.Provider value={value}>{children}</CarritoContext.Provider>
}

export const useCarrito = () => useContext(CarritoContext)
