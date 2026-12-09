import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { authErrorMessage, useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { user, login, register } = useAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from ?? '/gestion'
  const [modo, setModo] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)

  if (user) return <Navigate to={from} replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!email.trim() || !password) return setError('Completá email y contraseña.')
    if (modo === 'registro' && password.length < 6) return setError('La contraseña debe tener al menos 6 caracteres.')
    setEnviando(true)
    try {
      await (modo === 'login' ? login : register)(email.trim(), password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(authErrorMessage(err))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="form-box">
      <h1>{modo === 'login' ? 'Ingresar' : 'Crear cuenta'}</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label className="form__field">
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </label>
        <label className="form__field">
          Contraseña
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={modo === 'login' ? 'current-password' : 'new-password'} />
        </label>
        {error && <p className="form__error" role="alert">{error}</p>}
        <button className="btn" disabled={enviando}>{enviando ? 'Enviando…' : modo === 'login' ? 'Ingresar' : 'Registrarme'}</button>
      </form>
      <p>
        <button type="button" className="link" onClick={() => { setModo(modo === 'login' ? 'registro' : 'login'); setError(null) }}>
          {modo === 'login' ? '¿No tenés cuenta? Registrate' : '¿Ya tenés cuenta? Ingresá'}
        </button>
      </p>
    </section>
  )
}
