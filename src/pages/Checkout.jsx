import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import styles from '../styles/Checkout.module.css'

export default function Checkout() {
  const { state, dispatch } = useCart()
  const navigate = useNavigate()

  const items = state.items
  const total = items.reduce((acc, it) => acc + it.price * (it.qty || 1), 0)

  const handlePay = () => {
    // 1) Alerta de confirmación
    window.alert('✅ Pedido realizado con éxito')
    // 2) Vaciar carrito
    dispatch({ type: 'CLEAR_CART' })
    // 3) Redirigir a Home
    navigate('/home')
  }

  if (items.length === 0) {
    return (
      <main className={styles['checkout']}>
        <h2 className={styles['checkout__title']}>Checkout</h2>
        <p className={styles['checkout__empty']}>
          Tu carrito está vacío. ¿Quieres volver a la <Link to="/home" className={styles['checkout__link']}>tienda</Link>?
        </p>
      </main>
    )
  }

  return (
    <main className={styles['checkout']} aria-labelledby="checkout-title">
      <header>
        <h2 id="checkout-title" className={styles['checkout__title']}>Checkout</h2>
        <p className={styles['checkout__subtitle']}>Revisa tu pedido antes de pagar.</p>
      </header>

      <section className={styles['checkout__list']} aria-label="Resumen del carrito">
        {items.map((it) => (
          <div key={it.id} className={styles['checkout__row']}>
            <img
              src={it.image}
              alt={`Portada de ${it.title}`}
              className={styles['checkout__image']}
              width="64"
              height="90"
              loading="lazy"
            />
            <div>
              <p className={styles['checkout__name']}>{it.title}</p>
              <p className={styles['checkout__meta']}>de {it.author}</p>
            </div>
            <div className={styles['checkout__qty']}>x{it.qty || 1}</div>
            <div className={styles['checkout__price']}>€ {(it.price * (it.qty || 1)).toFixed(2)}</div>
          </div>
        ))}
      </section>

      <div className={styles['checkout__footer']}>
        <p className={styles['checkout__total']}>Total: <strong>€ {total.toFixed(2)}</strong></p>
        <button
          className={styles['checkout__pay']}
          onClick={handlePay}
          aria-label="Pagar y finalizar pedido"
        >
          Pagar
        </button>
      </div>
    </main>
  )
}
