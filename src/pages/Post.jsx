import { useParams } from 'react-router-dom'
import { FiHeart, FiMessageCircle, FiSmile } from 'react-icons/fi'
import { FaHeart } from 'react-icons/fa'
import { useStore } from '../state/store.js'
import { useState } from 'react'

export default function Post(){
  const { postId } = useParams()
  const { posts, getUser, timeAgo, currentUser, toggleLike, addComment } = useStore()
  const p = posts.find(x => x.id === postId)
  if (!p) return <div>Post not found</div>
  const u = getUser(p.userId)
  const [text, setText] = useState('')
  const liked = !!currentUser && p.likes.includes(currentUser.id)
  return (
    <article className="card" style={{maxWidth:600, margin:'0 auto'}}>
      <div className="card-header">
        <img className="avatar" src={u.avatar} alt={u.username} />
        <strong>@{u.username}</strong>
        <span className="text-muted" style={{marginLeft:'auto'}}>{timeAgo(p.createdAt)}</span>
      </div>
  <img className="card-img" src={p.image} alt="post" />
      <div className="card-actions comment-actions">
        <button className="post-action" aria-label="Like" onClick={()=>toggleLike(p.id)}>
          {liked ? <FaHeart size={22} className="liked" /> : <FiHeart size={22} />}
        </button>
        <span className="text-muted"><FiMessageCircle size={18} /> {p.comments.length}</span>
      </div>
      <div className="card-meta">
        <div className="caption"><strong>{u.username}</strong> {p.caption}</div>
        <div style={{display:'grid', gap:8, marginTop:8}}>
          {p.comments.map(c => {
            const cu = getUser(c.userId)
            return (
              <div key={c.id} className="comment-row">
                <strong>{cu.username}</strong>
                <span className="text">{c.text}</span>
                <span className="meta-small" style={{marginLeft:'auto'}}>{timeAgo(c.createdAt)}</span>
              </div>
            )
          })}
        </div>
        <form onSubmit={(e)=>{e.preventDefault(); if(text.trim()){ addComment(p.id, text); setText('') }}} className="flex" style={{marginTop:8, alignItems:'center'}}>
          <FiSmile size={18} className="text-muted" />
          <input className="input" placeholder="Add a comment..." value={text} onChange={e=>setText(e.target.value)} />
          <button className="post-action link" type="submit" disabled={!text.trim()} style={{opacity: text.trim()?1:.5}}>Post</button>
        </form>
      </div>
    </article>
  )
}
