import { Link } from 'react-router-dom'
import styles from '../styles/BookCard.module.css'

export default function BookCard({ book }) {
  const { id, title, author, price, image } = book
  return (
    <article className={styles['book-card']}>
      <img
        src={image}
        alt={`Portada de ${title}`}
        className={styles['book-card__image']}
        loading="lazy"
        width="300"
        height="420"
      />
      <div className={styles['book-card__body']}>
        <h3 className={styles['book-card__title']}>{title}</h3>
        <p className={styles['book-card__author']}>{author}</p>
        <p className={styles['book-card__price']}>€ {price}</p>
        <Link to={`/book/${id}`} className={styles['book-card__link']} aria-label={`Ver ${title}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  )
}
