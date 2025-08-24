import { useEffect, useMemo, useState } from 'react'
import data from '../data/books.json'
import SearchBar from '../components/SearchBar'
import BookList from '../components/BookList'

export default function Home() {
  const [query, setQuery] = useState('')
  const [books, setBooks] = useState([])

  // Cargar mocks (simula fetch; aquí sólo importamos JSON local)
  useEffect(() => {
    setBooks(data)
  }, [])

  // Filtro por título (case-insensitive)
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return books
    return books.filter(b => b.title.toLowerCase().includes(q))
  }, [books, query])

  return (
    <main style={{ padding: '1.5rem' }}>
      <h2 style={{ margin: 0 }}>Tienda</h2>
      <p style={{ color: '#6b7280', marginTop: '.25rem' }}>
        Usa la barra de búsqueda para filtrar por <strong>título</strong>.
      </p>

      <SearchBar value={query} onChange={setQuery} />
      <BookList books={filtered} />
    </main>
  )
}
