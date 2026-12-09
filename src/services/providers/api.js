// Proveedor para desarrollo local: API REST propia (backend/) con Postgres y login por JWT.
const BASE = import.meta.env.VITE_API_URL ?? '/api'
const TOKEN_KEY = 'token'
const EMAIL_KEY = 'email'
const listeners = new Set()

const currentUser = () => {
  const email = localStorage.getItem(EMAIL_KEY)
  return localStorage.getItem(TOKEN_KEY) && email ? { email } : null
}
const notify = () => listeners.forEach((cb) => cb(currentUser()))

const setSession = (token, email) => {
  token ? localStorage.setItem(TOKEN_KEY, token) : localStorage.removeItem(TOKEN_KEY)
  email ? localStorage.setItem(EMAIL_KEY, email) : localStorage.removeItem(EMAIL_KEY)
  notify()
}

async function request(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem(TOKEN_KEY)
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { ...(body && { 'Content-Type': 'application/json' }), ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  })
  const data = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) {
    if (res.status === 401 && token) setSession(null, null) // sesión vencida
    const err = new Error(data?.error ?? `HTTP ${res.status}`)
    err.code = data?.code
    throw err
  }
  return data
}

export const crud = (name) => ({
  list: (filter = {}) => request(`/${name}?${new URLSearchParams(filter)}`),
  create: (data) => request(`/${name}`, { method: 'POST', body: data }),
  update: (id, data) => request(`/${name}/${id}`, { method: 'PUT', body: data }),
  remove: (id) => request(`/${name}/${id}`, { method: 'DELETE' }),
})

const authenticate = async (path, email, password) => {
  const { token } = await request(path, { method: 'POST', body: { email, password } })
  setSession(token, email)
}

export const auth = {
  onChange(cb) {
    listeners.add(cb)
    cb(currentUser())
    return () => {
      listeners.delete(cb)
    }
  },
  login: (email, password) => authenticate('/auth/login', email, password),
  register: (email, password) => authenticate('/auth/register', email, password),
  logout: async () => setSession(null, null),
}
