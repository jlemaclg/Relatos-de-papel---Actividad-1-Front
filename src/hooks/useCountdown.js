import { useEffect, useState } from 'react'

/**
 * Cuenta atrás en segundos. Llama a onFinish cuando llega a 0.
 * @param {number} seconds segundos iniciales
 * @param {() => void} onFinish callback al terminar
 */
export default function useCountdown(seconds = 5, onFinish = () => {}) {
  const [time, setTime] = useState(seconds)

  useEffect(() => {
    if (time <= 0) {
      onFinish()
      return
    }
    const id = setTimeout(() => setTime((t) => t - 1), 1000)
    return () => clearTimeout(id)
  }, [time, onFinish])

  return time
}
