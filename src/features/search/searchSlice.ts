import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Skill } from './types'

type SearchStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

export type SearchState = {
  query: string
  items: Skill[]
  status: SearchStatus
}

const initialState: SearchState = {
  query: '',
  items: [],
  status: 'idle',
}

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    searchQueryChanged(state, action: PayloadAction<string>) {
      state.query = action.payload
      if (action.payload.trim() === '') {
        state.items = []
        state.status = 'idle'
      } else {
        state.items = []
        state.status = 'loading'
      }
    },
    searchRetryRequested(state) {
      if (state.query.trim() !== '') {
        state.status = 'loading'
      }
    },
    searchStarted(state) {
      state.status = 'loading'
      state.items = []
    },
    searchSucceeded(state, action: PayloadAction<Skill[]>) {
      state.status = 'succeeded'
      state.items = action.payload
    },
    searchFailed(state) {
      state.status = 'failed'
      state.items = []
    },
    searchCleared(state) {
      state.items = []
      state.status = 'idle'
    },
  },
})

export const {
  searchQueryChanged,
  searchRetryRequested,
  searchStarted,
  searchSucceeded,
  searchFailed,
  searchCleared,
} = searchSlice.actions

export default searchSlice.reducer
