import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import useCountdown from '../hooks/useCountdown'

export default function Landing() {
  const navigate = useNavigate()
  const goHome = useCallback(() => navigate('/home'), [navigate])
  const time = useCountdown(5, goHome)

  return (
    <main className="landing" role="main" aria-labelledby="landing-title">
      <section className="landing__card">
        <h1 id="landing-title" className="landing__title">
          Bienvenido a <strong>Relatos de Papel</strong>
        </h1>
        <p className="landing__subtitle" aria-live="polite">
          Te llevamos a la tienda en <strong>{time}</strong> segundos…
        </p>
        <button className="landing__btn" onClick={goHome} aria-label="Ir a la tienda">
          Ir ahora
        </button>
      </section>
    </main>
  )
}
