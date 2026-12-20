import { call, delay, put, select, takeLatest } from 'redux-saga/effects'
import type { PayloadAction } from '@reduxjs/toolkit'
import { searchSkills } from './api'
import {
  searchCleared,
  searchFailed,
  searchQueryChanged,
  searchRetryRequested,
  searchStarted,
  searchSucceeded,
} from './searchSlice'
import type { Skill } from './types'
import type { RootState } from '../../store'

function* runSearch(query: string) {
  yield put(searchStarted())
  try {
    const items: Skill[] = yield call(searchSkills, query)
    yield put(searchSucceeded(items))
  } catch {
    yield put(searchFailed())
  }
}

function* handleQueryChange(action: PayloadAction<string>) {
  const query = action.payload.trim()
  if (query === '') {
    yield put(searchCleared())
    return
  }

  yield delay(300)
  yield* runSearch(query)
}

function* handleRetry() {
  const query: string = yield select((state: RootState) => state.search.query)
  const trimmed = query.trim()
  if (trimmed === '') {
    yield put(searchCleared())
    return
  }
  yield* runSearch(trimmed)
}

export function* watchSearch() {
  yield takeLatest(searchQueryChanged.type, handleQueryChange)
  yield takeLatest(searchRetryRequested.type, handleRetry)
}
