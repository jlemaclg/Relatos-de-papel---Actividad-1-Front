import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import Cart from './cart/Cart'
import styles from '../styles/Navbar.module.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { state } = useCart()
  const totalQty = state.items.reduce((acc, it) => acc + (it.qty || 1), 0)

  return (
    <>
      <header className={styles['navbar']}>
        <div className={styles['navbar__container']}>
          <Link to="/home" className={styles['navbar__brand']}>
            Relatos de Papel
          </Link>

          <nav className={styles['navbar__actions']} aria-label="Acciones">
            <Link to="/home" className={styles['navbar__link']}>Home</Link>
            <button
              className={styles['navbar__cart-btn']}
              onClick={() => setOpen(true)}
              aria-label={`Abrir carrito. ${totalQty} artículos`}
              aria-haspopup="dialog"
            >
              🛒 <span className={styles['navbar__badge']}>{totalQty}</span>
            </button>
          </nav>
        </div>
      </header>

      <Cart open={open} onClose={() => setOpen(false)} />
      {/* Empuje del contenido por la navbar fija */}
      <div style={{ height: '64px' }} aria-hidden="true" />
    </>
  )
}
