import { NEWS_API, getJson } from '../../api/http'
import type { NewsItem } from './types'

export function fetchNews(lastSeenId: number | null): Promise<NewsItem[]> {
  const query = lastSeenId === null ? '' : `?lastSeenId=${lastSeenId}`
  return getJson<NewsItem[]>(NEWS_API, `/api/news${query}`)
}
