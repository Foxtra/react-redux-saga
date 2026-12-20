import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { NEWS_PAGE_SIZE, type NewsItem } from './types'

type NewsStatus = 'idle' | 'loading' | 'ready'

export type NewsState = {
  items: NewsItem[]
  status: NewsStatus
  loadingMore: boolean
  hasMore: boolean
}

const initialState: NewsState = {
  items: [],
  status: 'idle',
  loadingMore: false,
  hasMore: true,
}

function lastBatchHasMore(batch: NewsItem[]): boolean {
  return batch.length === NEWS_PAGE_SIZE
}

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    newsRequested(state) {
      state.status = 'loading'
      state.items = []
      state.loadingMore = false
      state.hasMore = true
    },
    newsSucceeded(state, action: PayloadAction<NewsItem[]>) {
      state.status = 'ready'
      state.items = action.payload
      state.hasMore = lastBatchHasMore(action.payload)
    },
    newsMoreRequested(state) {
      state.loadingMore = true
    },
    newsMoreSucceeded(state, action: PayloadAction<NewsItem[]>) {
      state.loadingMore = false
      state.items.push(...action.payload)
      state.hasMore = lastBatchHasMore(action.payload)
    },
    newsLeft() {
      return initialState
    },
  },
})

export const {
  newsRequested,
  newsSucceeded,
  newsMoreRequested,
  newsMoreSucceeded,
  newsLeft,
} = newsSlice.actions

export default newsSlice.reducer
