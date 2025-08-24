import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import CartItem from './CartItem'
import styles from '../../styles/Cart.module.css'

export default function Cart({ open, onClose }) {
  const { state } = useCart()
  const navigate = useNavigate()

  const total = state.items.reduce((acc, it) => acc + it.price * (it.qty || 1), 0)

  return (
    <div className={`${styles['cart']} ${open ? styles['cart--open'] : ''}`} role="dialog" aria-modal="true" aria-label="Carrito">
      <div className={styles['cart__header']}>
        <h3 className={styles['cart__title']}>Tu carrito</h3>
        <button className={styles['cart__close']} onClick={onClose} aria-label="Cerrar carrito">✕</button>
      </div>

      <div className={styles['cart__body']}>
        {state.items.length === 0 ? (
          <p className={styles['cart__empty']}>Tu carrito está vacío.</p>
        ) : (
          state.items.map(item => <CartItem key={item.id} item={item} />)
        )}
      </div>

      <div className={styles['cart__footer']}>
        <p className={styles['cart__total']}>Total: <strong>€ {total.toFixed(2)}</strong></p>
        <button
          className={styles['cart__checkout']}
          onClick={() => { onClose(); navigate('/checkout') }}
          disabled={state.items.length === 0}
        >
          Ir a Checkout
        </button>
      </div>
    </div>
  )
}
