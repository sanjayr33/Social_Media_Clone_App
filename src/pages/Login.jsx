import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../state/store.js'

export default function Login(){
  const [username, setUsername] = useState('demo')
  const { login } = useStore()
  const navigate = useNavigate()
  const submit = (e) => {
    e.preventDefault()
    if (login(username)) navigate('/')
    else alert('User not found')
  }
  return (
    <div className="center" style={{height:'100%'}}>
      <form onSubmit={submit} style={{border:'1px solid var(--line)', padding:24, borderRadius:12, width:320, background:'#fff', display:'grid', gap:12}}>
        <h2 style={{textAlign:'center'}}>Instagram</h2>
        <input className="input" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} />
        <button className="btn" type="submit">Log in</button>
        <div className="text-muted" style={{textAlign:'center'}}>
          Try: demo or sanjay
        </div>
      </form>
    </div>
  )
}
