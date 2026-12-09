export function Spinner({ text = 'Cargando…' }) {
  return (
    <p className="status" role="status">
      <span className="spinner" aria-hidden="true" /> {text}
    </p>
  )
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status status--error" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn--ghost" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  )
}

// Renderiza spinner / error / contenido según el estado de useAsync.
export function Async({ state, children }) {
  if (state.loading) return <Spinner />
  if (state.error) return <ErrorMessage message={state.error} onRetry={state.reload} />
  return children(state.data)
}
