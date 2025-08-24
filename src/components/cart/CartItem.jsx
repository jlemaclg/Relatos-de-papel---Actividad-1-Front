import { useCart } from '../../context/CartContext'
import styles from '../../styles/CartItem.module.css'

export default function CartItem({ item }) {
  const { dispatch } = useCart()
  const { id, title, price, qty = 1, image } = item

  return (
    <article className={styles['cart-item']}>
      <img src={image} alt={`Portada de ${title}`} className={styles['cart-item__image']} width="56" height="78" />
      <div className={styles['cart-item__info']}>
        <h4 className={styles['cart-item__title']}>{title}</h4>
        <p className={styles['cart-item__meta']}>€ {price} · x{qty}</p>
      </div>
      <button
        className={styles['cart-item__remove']}
        onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: id })}
        aria-label={`Eliminar ${title} del carrito`}
      >
        Eliminar
      </button>
    </article>
  )
}
