import type { FormEvent } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { searchQueryChanged, searchRetryRequested } from './searchSlice'
import styles from './SearchPage.module.css'

export function SearchPage() {
  const dispatch = useAppDispatch()
  const { query, items, status } = useAppSelector((state) => state.search)
  const isEmpty = query.trim() === ''

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Поиск навыков</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          type="search"
          value={query}
          placeholder="Начните вводить название навыка"
          onChange={(event) => dispatch(searchQueryChanged(event.target.value))}
        />
      </form>

      {isEmpty ? (
        <p className={styles.hint}>Type something to search...</p>
      ) : null}

      {!isEmpty && status === 'loading' ? (
        <div className={styles.spinnerWrap} aria-label="Загрузка">
          <div className={styles.spinner} />
        </div>
      ) : null}

      {!isEmpty && status === 'failed' ? (
        <div className={styles.error}>
          <span>Произошла ошибка!</span>
          <button
            className={styles.retry}
            type="button"
            onClick={() => dispatch(searchRetryRequested())}
          >
            Повторить запрос
          </button>
        </div>
      ) : null}

      {!isEmpty && status === 'succeeded' ? (
        items.length > 0 ? (
          <ul className={styles.list}>
            {items.map((skill) => (
              <li className={styles.item} key={skill.id}>
                {skill.name}
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.hint}>Ничего не найдено</p>
        )
      ) : null}
    </div>
  )
}
