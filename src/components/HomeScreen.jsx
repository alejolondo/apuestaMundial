import styles from './HomeScreen.module.css'

const LOGO = `${import.meta.env.BASE_URL}wc2026-logo.svg`

export default function HomeScreen({ onStart }) {
  return (
    <div className={styles.screen}>
      <div className={`${styles.inner} animate-fade`}>

        <img src={LOGO} alt="FIFA World Cup 2026" className={styles.logo} />

        <p className={styles.subtitle}>Sorteo de Equipos</p>

        <div className={styles.divider} />


        <p className={styles.desc}>
          Realiza el sorteo de los <strong>48 equipos</strong> del Mundial FIFA 2026
          distribuidos en <strong>4 bombos</strong> entre tus amigos.
        </p>

        <button
          className="btn btn-gold"
          style={{ fontSize: '1.1rem', padding: '.85rem 2.8rem' }}
          onClick={onStart}
        >
           Iniciar Nuevo Sorteo
        </button>
      </div>
    </div>
  )
}
