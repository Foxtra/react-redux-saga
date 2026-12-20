import { NavLink, Outlet } from 'react-router-dom'
import styles from './Layout.module.css'

export function Layout() {
  return (
    <div className={styles.app}>
      <nav className={styles.nav}>
        <NavLink to="/" end>
          Задачи
        </NavLink>
        <NavLink to="/search">Поиск</NavLink>
        <NavLink to="/services">Список и детали</NavLink>
        <NavLink to="/news">Лента новостей</NavLink>
      </nav>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
