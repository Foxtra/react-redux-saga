import { SEARCH_API, getJson } from '../../api/http'
import type { Skill } from './types'

export function searchSkills(query: string): Promise<Skill[]> {
  return getJson<Skill[]>(SEARCH_API, `/api/search?q=${encodeURIComponent(query)}`)
}
