import styles from '../styles/SearchBar.module.css'

export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles['searchbar']}>
      <label htmlFor="q" className={styles['searchbar__label']}>
        Buscar por título
      </label>
      <input
        id="q"
        type="text"
        className={styles['searchbar__input']}
        placeholder="Ej: Cien Años de Soledad"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Buscar libro por título"
      />
    </div>
  )
}
