import { useStore } from '../state/store.js'
import { Link } from 'react-router-dom'

export default function Explore(){
  const { posts } = useStore()
  const sorted = [...posts].sort((a,b)=> b.likes.length - a.likes.length)
  return (
    <div className="grid">
      {sorted.map(p => (
        <Link key={p.id} to={`/p/${p.id}`}>
          <img src={p.image} alt="post" />
        </Link>
      ))}
    </div>
  )
}
