import * as api from './providers/api.js'
import * as firebase from './providers/firebase.js'

// Producción: Firebase (por defecto). Local con Docker: VITE_BACKEND=api (API + Postgres).
const provider = import.meta.env.VITE_BACKEND === 'api' ? api : firebase

export const { crud, auth } = provider
