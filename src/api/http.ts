export const SEARCH_API = 'http://localhost:7071'
export const SERVICES_API = 'http://localhost:7072'
export const NEWS_API = 'http://localhost:7073'

export async function getJson<T>(baseUrl: string, path: string): Promise<T> {
  const response = await fetch(`${baseUrl}${path}`)
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }
  return (await response.json()) as T
}
