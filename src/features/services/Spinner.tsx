import styles from './Services.module.css'

export function Spinner() {
  return (
    <div className={styles.spinnerWrap} aria-label="Загрузка">
      <div className={styles.spinner} />
    </div>
  )
}
