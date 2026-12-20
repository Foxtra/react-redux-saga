import { SERVICES_API, getJson } from '../../api/http'
import type { ServiceDetails, ServiceListItem } from './types'

export function fetchServices(): Promise<ServiceListItem[]> {
  return getJson<ServiceListItem[]>(SERVICES_API, '/api/services')
}

export function fetchServiceDetails(id: number): Promise<ServiceDetails> {
  return getJson<ServiceDetails>(SERVICES_API, `/api/services/${id}`)
}
