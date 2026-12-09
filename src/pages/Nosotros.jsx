import { Async } from '../components/Status.jsx'
import { useAsync } from '../hooks/useAsync.js'
import { getEquipo } from '../services/equipo.js'

export default function Nosotros() {
  const state = useAsync(getEquipo)

  return (
    <>
      <h1>Nosotros</h1>
      <p>Conocé al equipo detrás de Nova Shop.</p>
      <Async state={state}>
        {(equipo) =>
          equipo.length === 0 ? (
            <p className="status">Todavía no hay integrantes cargados.</p>
          ) : (
            <div className="grid">
              {equipo.map((m) => (
                <article key={m.id} className="card team">
                  <img className="team__avatar" src={m.foto} alt={`Foto de ${m.nombre}`} loading="lazy" />
                  <div className="card__body">
                    <h3>{m.nombre}</h3>
                    <p className="muted">{m.rol}</p>
                  </div>
                </article>
              ))}
            </div>
          )
        }
      </Async>
    </>
  )
}
