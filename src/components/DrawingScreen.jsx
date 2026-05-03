import styles from './DrawingScreen.module.css'

export default function DrawingScreen() {
  return (
    <div className={styles.screen}>
      <span className={styles.ball}>⚽</span>
      <p className={styles.title}>Realizando el sorteo…</p>
      <p className={styles.sub}>Mezclando equipos de los 4 bombos</p>
    </div>
  )
}
