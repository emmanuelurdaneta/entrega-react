-- Esquema y datos de ejemplo para el entorno local (se ejecuta al crear la base por primera vez).
CREATE TABLE productos (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  precio DOUBLE PRECISION NOT NULL CHECK (precio > 0),
  stock INTEGER NOT NULL CHECK (stock >= 0),
  imagen TEXT NOT NULL,
  oferta BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE cupones (
  id SERIAL PRIMARY KEY,
  codigo TEXT NOT NULL UNIQUE,
  descuento INTEGER NOT NULL CHECK (descuento BETWEEN 1 AND 100)
);

CREATE TABLE equipo (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  rol TEXT NOT NULL,
  foto TEXT NOT NULL
);

CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL
);

INSERT INTO productos (nombre, precio, stock, imagen, oferta) VALUES
  ('Auriculares Bluetooth', 24900, 15, 'https://picsum.photos/seed/auriculares/600/450', TRUE),
  ('Teclado mecánico', 38500, 8, 'https://picsum.photos/seed/teclado/600/450', FALSE),
  ('Mouse inalámbrico', 12900, 25, 'https://picsum.photos/seed/mouse/600/450', TRUE),
  ('Monitor 24 pulgadas', 189000, 5, 'https://picsum.photos/seed/monitor/600/450', FALSE),
  ('Cámara web HD', 21500, 12, 'https://picsum.photos/seed/webcam/600/450', TRUE),
  ('Parlante portátil', 29900, 0, 'https://picsum.photos/seed/parlante/600/450', FALSE);

INSERT INTO cupones (codigo, descuento) VALUES ('BIENVENIDO10', 10), ('NOVA20', 20);

INSERT INTO equipo (nombre, rol, foto) VALUES
  ('Ana Pérez', 'Dirección', 'https://i.pravatar.cc/300?img=5'),
  ('Luis Romero', 'Desarrollo', 'https://i.pravatar.cc/300?img=12'),
  ('Carla Díaz', 'Atención al cliente', 'https://i.pravatar.cc/300?img=47');
