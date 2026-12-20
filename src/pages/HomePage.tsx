import { Link } from 'react-router-dom'
import styles from '../components/Layout.module.css'

export function HomePage() {
  return (
    <div className={styles.home}>
      <h1>Redux Saga</h1>
      <p>Три бэкенда можно запускать одновременно, у каждого свой порт.</p>
      <ul>
        <li>
          <Link to="/search">Поиск</Link> — <code>search/backend</code>, порт 7071
        </li>
        <li>
          <Link to="/services">Список и детали</Link> —{' '}
          <code>main-details/backend</code>, порт 7072
        </li>
        <li>
          <Link to="/news">Лента новостей</Link> — <code>newsfeed/backend</code>,
          порт 7073
        </li>
      </ul>
    </div>
  )
}
