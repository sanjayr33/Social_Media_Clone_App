import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../state/store.js'

export default function Search(){
  const { users } = useStore()
  const [q, setQ] = useState('')
  const results = useMemo(()=> users.filter(u => [u.username, u.name].join(' ').toLowerCase().includes(q.toLowerCase())), [users, q])
  return (
    <div style={{maxWidth:600, margin:'0 auto'}}>
      <input className="input" placeholder="Search" value={q} onChange={e=>setQ(e.target.value)} />
      <div style={{display:'grid', gap:8, marginTop:12}}>
        {results.map(u => (
          <Link key={u.id} to={`/u/${u.username}`} style={{display:'flex', alignItems:'center', gap:12}}>
            <img className="avatar" src={u.avatar} alt={u.username} />
            <div>
              <div><strong>{u.username}</strong></div>
              <small className="text-muted">{u.name}</small>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
