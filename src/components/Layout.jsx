import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCarrito } from '../context/CarritoContext.jsx'

export default function Layout() {
  const { user, logout } = useAuth()
  const { cantidadTotal } = useCarrito()

  return (
    <div className="layout">
      <header className="header">
        <div className="container header__inner">
          <Link to="/" className="brand">
            Nova Shop
          </Link>
          <nav aria-label="Principal">
            <ul className="nav">
              <li><NavLink to="/" end>Inicio</NavLink></li>
              <li><NavLink to="/productos">Productos</NavLink></li>
              <li><NavLink to="/nosotros">Nosotros</NavLink></li>
              {user && <li><NavLink to="/gestion">Gestión</NavLink></li>}
              <li><NavLink to="/carrito">Carrito ({cantidadTotal})</NavLink></li>
              <li>
                {user ? (
                  <button type="button" className="btn btn--ghost" onClick={logout} title={user.email}>
                    Salir
                  </button>
                ) : (
                  <NavLink to="/login">Ingresar</NavLink>
                )}
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="container main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} Nova Shop · Proyecto final React</div>
      </footer>
    </div>
  )
}
