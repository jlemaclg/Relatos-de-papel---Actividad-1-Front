import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main style={{ padding: '2rem', textAlign: 'center' }}>
      <h2 style={{ marginTop: 0 }}>404 — Página no encontrada</h2>
      <p>La ruta que has visitado no existe.</p>
      <Link to="/home" style={{ textDecoration: 'none' }}>Volver a la tienda</Link>
    </main>
  )
}
