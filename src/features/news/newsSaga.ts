import {
  all,
  call,
  delay,
  fork,
  put,
  race,
  select,
  take,
  takeLatest,
} from 'redux-saga/effects'
import { fetchNews } from './api'
import {
  newsLeft,
  newsMoreRequested,
  newsMoreSucceeded,
  newsRequested,
  newsSucceeded,
} from './newsSlice'
import type { NewsItem } from './types'
import type { RootState } from '../../store'

function* fetchNewsWithRetry(lastSeenId: number | null) {
  while (true) {
    try {
      const items: NewsItem[] = yield call(fetchNews, lastSeenId)
      return items
    } catch {
      yield delay(3000)
    }
  }
}

function* handleNewsRequest() {
  const items: NewsItem[] = yield call(fetchNewsWithRetry, null)
  yield put(newsSucceeded(items))
}

function* handleNewsMore() {
  const lastSeenId: number | null = yield select((state: RootState) => {
    const last = state.news.items.at(-1)
    return last ? last.id : null
  })
  if (lastSeenId === null) {
    return
  }
  const items: NewsItem[] = yield call(fetchNewsWithRetry, lastSeenId)
  yield put(newsMoreSucceeded(items))
}

function* watchInitialNews() {
  yield takeLatest(newsRequested.type, function* runInitial() {
    yield race({
      work: call(handleNewsRequest),
      cancel: take(newsLeft.type),
    })
  })
}

function* watchMoreNews() {
  yield takeLatest(newsMoreRequested.type, function* runMore() {
    yield race({
      work: call(handleNewsMore),
      cancel: take(newsLeft.type),
    })
  })
}

export function* watchNews() {
  yield all([fork(watchInitialNews), fork(watchMoreNews)])
}
