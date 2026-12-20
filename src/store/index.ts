import { configureStore } from '@reduxjs/toolkit'
import createSagaMiddleware from 'redux-saga'
import newsReducer from '../features/news/newsSlice'
import { watchNews } from '../features/news/newsSaga'
import searchReducer from '../features/search/searchSlice'
import { watchSearch } from '../features/search/searchSaga'
import servicesReducer from '../features/services/servicesSlice'
import { watchServices } from '../features/services/servicesSaga'
import { all, fork } from 'redux-saga/effects'

const sagaMiddleware = createSagaMiddleware()

function* rootSaga() {
  yield all([fork(watchSearch), fork(watchServices), fork(watchNews)])
}

export const store = configureStore({
  reducer: {
    search: searchReducer,
    services: servicesReducer,
    news: newsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(sagaMiddleware),
})

sagaMiddleware.run(rootSaga)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
