import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { ErrorRetry } from './ErrorRetry'
import { Spinner } from './Spinner'
import { servicesRequested } from './servicesSlice'
import styles from './Services.module.css'

export function ServicesPage() {
  const dispatch = useAppDispatch()
  const { list, listStatus } = useAppSelector((state) => state.services)

  useEffect(() => {
    dispatch(servicesRequested())
  }, [dispatch])

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Список услуг</h1>
      {listStatus === 'loading' || listStatus === 'idle' ? <Spinner /> : null}
      {listStatus === 'failed' ? (
        <ErrorRetry onRetry={() => dispatch(servicesRequested())} />
      ) : null}
      {listStatus === 'succeeded' ? (
        <ul className={styles.list}>
          {list.map((service) => (
            <li className={styles.item} key={service.id}>
              <Link className={styles.link} to={`/services/${service.id}/details`}>
                {service.name}
              </Link>{' '}
              <span className={styles.price}>{service.price} ₽</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
