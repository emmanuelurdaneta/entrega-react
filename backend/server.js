// API local para desarrollo: reemplaza a Firebase cuando el sitio corre con Docker.
import bcrypt from 'bcryptjs'
import express from 'express'
import jwt from 'jsonwebtoken'
import pg from 'pg'

const { DATABASE_URL, JWT_SECRET = 'dev-secret', ADMIN_EMAIL, ADMIN_PASSWORD, PORT = 3000 } = process.env
const pool = new pg.Pool({ connectionString: DATABASE_URL })

const tables = {
  productos: {
    cols: ['nombre', 'precio', 'stock', 'imagen', 'oferta'],
    validate: (b) =>
      !String(b.nombre ?? '').trim() ? 'El nombre es obligatorio.'
      : !(Number(b.precio) > 0) ? 'El precio debe ser mayor a 0.'
      : !(Number.isInteger(b.stock) && b.stock >= 0) ? 'El stock debe ser un entero mayor o igual a 0.'
      : !String(b.imagen ?? '').trim() ? 'La imagen es obligatoria.'
      : null,
  },
  cupones: {
    cols: ['codigo', 'descuento'],
    validate: (b) =>
      !String(b.codigo ?? '').trim() ? 'El código es obligatorio.'
      : !(Number.isInteger(b.descuento) && b.descuento >= 1 && b.descuento <= 100) ? 'El descuento debe ser un entero entre 1 y 100.'
      : null,
  },
  equipo: { cols: ['nombre', 'rol', 'foto'], readOnly: true },
}

const app = express()
app.use(express.json())

const wrap = (fn) => (req, res) =>
  fn(req, res).catch((err) => {
    console.error(err)
    res.status(err.code === '23505' ? 409 : 500).json({ error: err.code === '23505' ? 'Ya existe un registro con ese valor.' : 'Error interno del servidor.' })
  })

const requireAuth = (req, res, next) => {
  try {
    jwt.verify((req.headers.authorization ?? '').replace('Bearer ', ''), JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'No autorizado.' })
  }
}

// ---- Auth ----
const signToken = (email) => jwt.sign({ email }, JWT_SECRET, { expiresIn: '8h' })
const fail = (res, status, code, error) => res.status(status).json({ code, error })

app.post('/api/auth/login', wrap(async (req, res) => {
  const { email = '', password = '' } = req.body
  const { rows } = await pool.query('SELECT password_hash FROM usuarios WHERE email = $1', [email.toLowerCase()])
  if (!rows[0] || !(await bcrypt.compare(password, rows[0].password_hash))) {
    return fail(res, 401, 'auth/invalid-credential', 'Credenciales inválidas.')
  }
  res.json({ token: signToken(email.toLowerCase()) })
}))

app.post('/api/auth/register', wrap(async (req, res) => {
  const email = String(req.body.email ?? '').trim().toLowerCase()
  const password = String(req.body.password ?? '')
  if (!/^\S+@\S+\.\S+$/.test(email)) return fail(res, 400, 'auth/invalid-email', 'Email inválido.')
  if (password.length < 6) return fail(res, 400, 'auth/weak-password', 'Contraseña muy corta.')
  try {
    await pool.query('INSERT INTO usuarios (email, password_hash) VALUES ($1, $2)', [email, await bcrypt.hash(password, 10)])
  } catch (err) {
    if (err.code === '23505') return fail(res, 409, 'auth/email-already-in-use', 'Email ya registrado.')
    throw err
  }
  res.status(201).json({ token: signToken(email) })
}))

// ---- CRUD genérico (los nombres de tabla y columna salen de la lista blanca `tables`) ----
for (const [name, { cols, validate, readOnly }] of Object.entries(tables)) {
  app.get(`/api/${name}`, wrap(async (req, res) => {
    const filters = cols.filter((c) => req.query[c] !== undefined)
    const where = filters.length ? `WHERE ${filters.map((c, i) => `${c} = $${i + 1}`).join(' AND ')}` : ''
    const { rows } = await pool.query(`SELECT id, ${cols.join(', ')} FROM ${name} ${where} ORDER BY id`, filters.map((c) => req.query[c]))
    res.json(rows)
  }))
  if (readOnly) continue

  const bodyValues = (b) => cols.map((c) => (c === 'codigo' ? String(b[c]).trim().toUpperCase() : b[c]))

  app.post(`/api/${name}`, requireAuth, wrap(async (req, res) => {
    const error = validate(req.body)
    if (error) return res.status(400).json({ error })
    const { rows } = await pool.query(
      `INSERT INTO ${name} (${cols.join(', ')}) VALUES (${cols.map((_, i) => `$${i + 1}`).join(', ')}) RETURNING id`,
      bodyValues(req.body),
    )
    res.status(201).json(rows[0])
  }))

  app.put(`/api/${name}/:id`, requireAuth, wrap(async (req, res) => {
    const error = validate(req.body)
    if (error) return res.status(400).json({ error })
    const { rowCount } = await pool.query(
      `UPDATE ${name} SET ${cols.map((c, i) => `${c} = $${i + 1}`).join(', ')} WHERE id = $${cols.length + 1}`,
      [...bodyValues(req.body), req.params.id],
    )
    rowCount ? res.status(204).end() : res.status(404).json({ error: 'No encontrado.' })
  }))

  app.delete(`/api/${name}/:id`, requireAuth, wrap(async (req, res) => {
    await pool.query(`DELETE FROM ${name} WHERE id = $1`, [req.params.id])
    res.status(204).end()
  }))
}

// ---- Arranque: crea el admin inicial si no existe ----
if (ADMIN_EMAIL && ADMIN_PASSWORD) {
  await pool.query('INSERT INTO usuarios (email, password_hash) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING', [
    ADMIN_EMAIL.toLowerCase(),
    await bcrypt.hash(ADMIN_PASSWORD, 10),
  ])
}

app.listen(PORT, () => console.log(`API escuchando en :${PORT}`))
