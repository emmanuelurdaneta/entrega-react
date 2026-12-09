import { useCallback, useEffect, useState } from 'react'

// Ejecuta una función async (la referencia debe ser estable) y expone data/loading/error.
export function useAsync(fn) {
  const [state, setState] = useState({ data: null, loading: true, error: null })

  const reload = useCallback(() => {
    let active = true
    setState((s) => ({ ...s, loading: true, error: null }))
    fn()
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch((err) => {
        console.error(err)
        active && setState({ data: null, loading: false, error: 'No se pudieron obtener los datos. Intentá nuevamente.' })
      })
    return () => {
      active = false
    }
  }, [fn])

  useEffect(() => reload(), [reload])

  return { ...state, reload }
}
