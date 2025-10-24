import { useState, useRef } from 'react'
import { FiHeart, FiMessageCircle } from 'react-icons/fi'
import { useStore } from '../state/store.js'

export default function PostCard({ post }) {
  const { getUser, toggleLike, addComment, timeAgo, currentUser } = useStore()
  const user = getUser(post.userId)
  const [comment, setComment] = useState('')
  const [heartPop, setHeartPop] = useState(false)
  const imgWrapRef = useRef(null)

  const liked = currentUser ? post.likes.includes(currentUser.id) : false
  const likeCount = post.likes.length

  const onDoubleTap = () => {
    if (!liked) toggleLike(post.id)
    setHeartPop(true)
    window.setTimeout(() => setHeartPop(false), 900)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!comment.trim()) return
    addComment(post.id, comment.trim())
    setComment('')
  }

  return (
    <article className="card" aria-label={`Post by ${user?.username}`}>
      <header className="card-header">
        <img className="avatar" src={user?.avatar} alt={user?.username} />
        <div>
          <div className="meta-line">
            <strong>{user?.username}</strong>
            <span className="meta-small">• {timeAgo(post.createdAt)}</span>
          </div>
        </div>
      </header>

      <div className="post-media" ref={imgWrapRef} onDoubleClick={onDoubleTap}>
        <img className="card-img" src={post.image} alt={post.caption || 'post image'} loading="lazy" />
        <div className="like-overlay">
          {heartPop && <FiHeart size={96} className="heart-anim" />}
        </div>
      </div>

      <div className="card-actions">
        <button
          className={`post-action ${liked ? 'liked icon-pop' : ''}`}
          aria-label={liked ? 'Unlike' : 'Like'}
          title={liked ? 'Unlike' : 'Like'}
          onClick={() => toggleLike(post.id)}
        >
          <FiHeart size={24} />
        </button>
        <button className="post-action" aria-label="Comment" title="Comment" onClick={() => imgWrapRef.current?.focus?.()}>
          <FiMessageCircle size={24} />
        </button>
      </div>

      <div className="card-meta">
        <div className="meta-line">
          <strong>{likeCount}</strong>
          <span className="text-muted">{likeCount === 1 ? 'like' : 'likes'}</span>
        </div>
        {post.caption && (
          <p className="caption" style={{ margin: '8px 0' }}>
            <strong>{user?.username} </strong>
            {post.caption}
          </p>
        )}
        {post.comments?.slice(-2).map((c) => {
          const cu = getUser(c.userId)
          return (
            <div key={c.id} className="comment-row">
              <img className="avatar" src={cu?.avatar} alt={cu?.username} />
              <div className="text">
                <p>
                  <strong>{cu?.username} </strong>
                  {c.text}
                </p>
                <div className="meta-small">{timeAgo(c.createdAt)}</div>
              </div>
            </div>
          )
        })}

        {currentUser && (
          <form onSubmit={onSubmit} className="flex" style={{ marginTop: 8 }}>
            <input
              className="input"
              placeholder="Add a comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              aria-label="Add a comment"
            />
            <button className="btn" type="submit" disabled={!comment.trim()}>
              Post
            </button>
          </form>
        )}
      </div>
    </article>
  )
}
