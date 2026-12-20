import styles from './Services.module.css'

type ErrorRetryProps = {
  onRetry: () => void
}

export function ErrorRetry({ onRetry }: ErrorRetryProps) {
  return (
    <div className={styles.error}>
      <span>Произошла ошибка!</span>
      <button className={styles.retry} type="button" onClick={onRetry}>
        Повторить запрос
      </button>
    </div>
  )
}
