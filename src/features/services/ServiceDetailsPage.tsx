import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { ErrorRetry } from './ErrorRetry'
import { Spinner } from './Spinner'
import { detailsRequested } from './servicesSlice'
import styles from './Services.module.css'

export function ServiceDetailsPage() {
  const dispatch = useAppDispatch()
  const { id } = useParams()
  const serviceId = Number(id)
  const { details, detailsStatus } = useAppSelector((state) => state.services)

  useEffect(() => {
    if (Number.isFinite(serviceId)) {
      dispatch(detailsRequested(serviceId))
    }
  }, [dispatch, serviceId])

  return (
    <div className={styles.page}>
      <Link className={styles.back} to="/services">
        ← К списку услуг
      </Link>
      <h1 className={styles.title}>Детали услуги</h1>
      {detailsStatus === 'loading' || detailsStatus === 'idle' ? <Spinner /> : null}
      {detailsStatus === 'failed' ? (
        <ErrorRetry onRetry={() => dispatch(detailsRequested(serviceId))} />
      ) : null}
      {detailsStatus === 'succeeded' && details ? (
        <div className={styles.details}>
          <strong>{details.name}</strong>
          <p>Цена: {details.price} ₽</p>
          <p>{details.content}</p>
        </div>
      ) : null}
    </div>
  )
}
