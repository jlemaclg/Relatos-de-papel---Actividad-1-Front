import BookCard from './BookCard'
import styles from '../styles/BookList.module.css'

export default function BookList({ books }) {
  if (!books?.length) {
    return <p className={styles['book-list__empty']}>No se encontraron libros.</p>
  }
  return (
    <section className={styles['book-list']} aria-label="Listado de libros">
      {books.map((b) => (
        <BookCard key={b.id} book={b} />
      ))}
    </section>
  )
}
