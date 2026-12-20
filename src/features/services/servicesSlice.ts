import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { ServiceDetails, ServiceListItem } from './types'

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

type ServicesState = {
  list: ServiceListItem[]
  listStatus: RequestStatus
  details: ServiceDetails | null
  detailsStatus: RequestStatus
  detailsId: number | null
}

const initialState: ServicesState = {
  list: [],
  listStatus: 'idle',
  details: null,
  detailsStatus: 'idle',
  detailsId: null,
}

const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    servicesRequested(state) {
      state.listStatus = 'loading'
      state.list = []
    },
    servicesSucceeded(state, action: PayloadAction<ServiceListItem[]>) {
      state.listStatus = 'succeeded'
      state.list = action.payload
    },
    servicesFailed(state) {
      state.listStatus = 'failed'
      state.list = []
    },
    detailsRequested(state, action: PayloadAction<number>) {
      state.detailsId = action.payload
      state.detailsStatus = 'loading'
      state.details = null
    },
    detailsSucceeded(state, action: PayloadAction<ServiceDetails>) {
      state.detailsStatus = 'succeeded'
      state.details = action.payload
    },
    detailsFailed(state) {
      state.detailsStatus = 'failed'
      state.details = null
    },
  },
})

export const {
  servicesRequested,
  servicesSucceeded,
  servicesFailed,
  detailsRequested,
  detailsSucceeded,
  detailsFailed,
} = servicesSlice.actions

export default servicesSlice.reducer
