import { createContext, useContext, useEffect, useState } from 'react'
import { auth } from '../services/provider.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(
    () =>
      auth.onChange((u) => {
        setUser(u)
        setLoading(false)
      }),
    [],
  )

  const value = { user, loading, login: auth.login, register: auth.register, logout: auth.logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)

export const authErrorMessage = (err) =>
  ({
    'auth/invalid-credential': 'Email o contraseña incorrectos.',
    'auth/email-already-in-use': 'Ese email ya está registrado.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
    'auth/invalid-email': 'El email no es válido.',
    'auth/too-many-requests': 'Demasiados intentos. Probá más tarde.',
  })[err.code] ?? 'No se pudo completar la operación. Intentá de nuevo.'
