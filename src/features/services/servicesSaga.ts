import { call, put, takeLatest } from 'redux-saga/effects'
import type { PayloadAction } from '@reduxjs/toolkit'
import { fetchServiceDetails, fetchServices } from './api'
import {
  detailsFailed,
  detailsRequested,
  detailsSucceeded,
  servicesFailed,
  servicesRequested,
  servicesSucceeded,
} from './servicesSlice'
import type { ServiceDetails, ServiceListItem } from './types'

function* handleServicesRequest() {
  try {
    const items: ServiceListItem[] = yield call(fetchServices)
    yield put(servicesSucceeded(items))
  } catch {
    yield put(servicesFailed())
  }
}

function* handleDetailsRequest(action: PayloadAction<number>) {
  try {
    const details: ServiceDetails = yield call(fetchServiceDetails, action.payload)
    yield put(detailsSucceeded(details))
  } catch {
    yield put(detailsFailed())
  }
}

export function* watchServices() {
  yield takeLatest(servicesRequested.type, handleServicesRequest)
  yield takeLatest(detailsRequested.type, handleDetailsRequest)
}
