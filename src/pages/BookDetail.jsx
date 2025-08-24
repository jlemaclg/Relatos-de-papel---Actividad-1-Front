import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import data from '../data/books.json'
import { useCart } from '../context/CartContext'

export default function BookDetail() {
  const { id } = useParams()
  const { dispatch } = useCart()

  const book = useMemo(
    () => data.find(b => String(b.id) === String(id)),
    [id]
  )

  if (!book) {
    return (
      <main style={{ padding: '1.5rem' }}>
        <p>Libro no encontrado.</p>
        <Link to="/home">Volver</Link>
      </main>
    )
  }

  const addToCart = () => {
    dispatch({ type: 'ADD_ITEM', payload: book })
  }

  return (
    <main style={{ padding: '1.5rem', display: 'grid', gap: '1rem', alignItems: 'start' }}>
      <Link to="/home">← Volver</Link>

      <section style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 320px) 1fr', gap: '1.2rem' }}>
        <img src={book.image} alt={`Portada de ${book.title}`} style={{ width: '100%', height: 'auto', borderRadius: '12px', border: '1px solid #eee' }} />
        <div>
          <h2 style={{ marginTop: 0 }}>{book.title}</h2>
          <p style={{ color: '#6b7280' }}>de {book.author}</p>
          <p style={{ fontWeight: 700, fontSize: '1.2rem' }}>€ {book.price}</p>

          <button
            onClick={addToCart}
            style={{ background: '#111827', color: '#fff', border: 0, padding: '.7rem 1rem', borderRadius: '.7rem', cursor: 'pointer' }}
            aria-label={`Añadir ${book.title} al carrito`}
          >
            Añadir al carrito
          </button>
        </div>
      </section>
    </main>
  )
}
