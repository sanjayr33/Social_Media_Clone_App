import { useStore } from '../state/store.js'

export default function Notifications(){
  const { notifications, getUser, timeAgo } = useStore()
  if (!notifications.length) return <div className="center" style={{height:'60vh'}}>No notifications yet</div>
  return (
    <div style={{maxWidth:600, margin:'0 auto', display:'grid', gap:8}}>
      {notifications.map(n => {
        const u = getUser(n.actorId)
        const text = n.type === 'like' ? 'liked your photo' : n.type === 'follow' ? 'started following you' : n.type === 'comment' ? 'commented on your photo' : 'did something'
        return (
          <div key={n.id} style={{display:'flex', alignItems:'center', gap:12, borderBottom:'1px solid var(--line)', padding:'8px 0'}}>
            <img className="avatar" src={u.avatar} alt={u.username} />
            <div>
              <div><strong>{u.username}</strong> {text}</div>
              <small className="text-muted">{timeAgo(n.createdAt)}</small>
            </div>
          </div>
        )
      })}
    </div>
  )
}
