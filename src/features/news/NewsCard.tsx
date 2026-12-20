import { useState } from 'react'
import {
  decodeNewsText,
  formatCount,
  formatNewsDate,
  pickLargestUrl,
} from './format'
import type { NewsAttachment, NewsItem } from './types'
import styles from './News.module.css'

const AUTHOR = 'Университет интернет-профессий Нетология'

const AVATAR =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#fff"/><circle cx="20" cy="8" r="5" fill="#e53935"/><circle cx="30" cy="14" r="5" fill="#fb8c00"/><circle cx="32" cy="24" r="5" fill="#fdd835"/><circle cx="24" cy="32" r="5" fill="#43a047"/><circle cx="12" cy="30" r="5" fill="#1e88e5"/><circle cx="8" cy="18" r="5" fill="#8e24aa"/></svg>`,
  )

function MediaImage({ src, className }: { src: string | null; className: string }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return <div className={styles.placeholder}>Изображение недоступно</div>
  }
  return (
    <img
      className={className}
      src={src}
      alt=""
      onError={() => setFailed(true)}
    />
  )
}

function Attachment({ attachment }: { attachment: NewsAttachment }) {
  if (attachment.type === 'photo' && attachment.photo) {
    return (
      <MediaImage
        src={pickLargestUrl(attachment.photo.sizes)}
        className={styles.media}
      />
    )
  }

  if (attachment.type === 'video' && attachment.video) {
    const preview =
      pickLargestUrl(attachment.video.image) ??
      pickLargestUrl(attachment.video.first_frame)
    return <MediaImage src={preview} className={styles.media} />
  }

  if (attachment.type === 'link' && attachment.link) {
    const { link } = attachment
    return (
      <a
        className={styles.linkCard}
        href={link.url}
        target="_blank"
        rel="noreferrer"
      >
        {link.photo ? (
          <MediaImage
            src={pickLargestUrl(link.photo.sizes)}
            className={styles.linkImage}
          />
        ) : null}
        <div className={styles.linkBody}>
          {link.title ? <p className={styles.linkTitle}>{link.title}</p> : null}
          {link.caption ? (
            <p className={styles.linkCaption}>{link.caption}</p>
          ) : null}
        </div>
      </a>
    )
  }

  return null
}

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <img className={styles.avatar} src={AVATAR} alt="" />
        <div className={styles.meta}>
          <p className={styles.author}>{AUTHOR}</p>
          <p className={styles.date}>{formatNewsDate(item.date)}</p>
        </div>
      </header>
      {item.text ? <p className={styles.text}>{decodeNewsText(item.text)}</p> : null}
      {item.attachments?.map((attachment, index) => (
        <Attachment key={`${item.id}-${index}`} attachment={attachment} />
      ))}
      <footer className={styles.footer}>
        <span className={styles.stat}>♡ {formatCount(item.likes?.count ?? 0)}</span>
        <span className={styles.stat}>💬 {formatCount(item.comments?.count ?? 0)}</span>
        <span className={styles.stat}>↗ {formatCount(item.reposts?.count ?? 0)}</span>
        <span className={`${styles.stat} ${styles.views}`}>
          👁 {formatCount(item.views?.count ?? 0)}
        </span>
      </footer>
    </article>
  )
}
