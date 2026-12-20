export type NewsPhotoSize = {
  type?: string
  url: string
  width: number
  height: number
}

export type NewsPhoto = {
  sizes: NewsPhotoSize[]
}

export type NewsLink = {
  url: string
  title?: string
  caption?: string
  description?: string
  photo?: NewsPhoto
}

export type NewsVideo = {
  title?: string
  image?: NewsPhotoSize[]
  first_frame?: NewsPhotoSize[]
}

export type NewsAttachment = {
  type: string
  photo?: NewsPhoto
  link?: NewsLink
  video?: NewsVideo
}

export type NewsItem = {
  id: number
  date: number
  text: string
  attachments?: NewsAttachment[]
  comments?: { count: number }
  likes?: { count: number }
  reposts?: { count: number }
  views?: { count: number }
}

export const NEWS_PAGE_SIZE = 5
