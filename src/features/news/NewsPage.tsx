import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { NewsCard } from './NewsCard'
import { newsLeft, newsMoreRequested, newsRequested } from './newsSlice'
import styles from './News.module.css'

export function NewsPage() {
  const dispatch = useAppDispatch()
  const { items, status, loadingMore, hasMore } = useAppSelector(
    (state) => state.news,
  )

  useEffect(() => {
    dispatch(newsRequested())
    return () => {
      dispatch(newsLeft())
    }
  }, [dispatch])

  return (
    <div className={styles.page}>
      {status === 'loading' || status === 'idle' ? (
        <div className={styles.initialSpinner} aria-label="Загрузка">
          <div className={styles.spinner} />
        </div>
      ) : (
        <div className={styles.feed}>
          {items.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
          {hasMore ? (
            <div className={styles.moreWrap}>
              {loadingMore ? (
                <div className={styles.loadingMore}>...</div>
              ) : (
                <button
                  className={styles.moreButton}
                  type="button"
                  onClick={() => dispatch(newsMoreRequested())}
                >
                  К предыдущим записям
                </button>
              )}
            </div>
          ) : null}
        </div>
      )}
    </div>
  )
}
