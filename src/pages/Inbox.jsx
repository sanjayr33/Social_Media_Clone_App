import { useStore } from '../state/store.js'
import { useMemo, useState } from 'react'
import { useEffect, useRef } from 'react'
export default function Inbox(){
  const { users, currentUser, messages, sendMessage, getUser } = useStore()
  const others = users.filter(u => u.id !== currentUser?.id)
  const [activeId, setActiveId] = useState(others[0]?.id ?? null)
  const [text, setText] = useState('')
  const containerRef = useRef(null)
  const inputRef = useRef(null)

  // keep activeId in-sync when user list changes
  useEffect(() => {
    if (!activeId && others[0]) setActiveId(others[0].id)
    // if current active user was removed, pick the first available
    if (activeId && !others.find(u => u.id === activeId)) {
      setActiveId(others[0]?.id ?? null)
    }
  }, [others, activeId])

  const thread = useMemo(() => {
    if (!currentUser || !activeId) return []
    return messages
      .filter(m =>
        (m.fromId === currentUser.id && m.toId === activeId) ||
        (m.toId === currentUser.id && m.fromId === activeId)
      )
      .sort((a,b) => (a.createdAt || 0) - (b.createdAt || 0))
  }, [messages, currentUser, activeId])

  // autoscroll to bottom when thread changes
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    // scroll to bottom smoothly
    requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight
    })
  }, [thread.length])

  function formatTime(ts){
    if (!ts) return ''
    const d = new Date(ts)
    return d.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})
  }

  function handleSend(){
    const trimmed = text.trim()
    if (!trimmed || !activeId) return
    sendMessage(activeId, trimmed)
    setText('')
    inputRef.current?.focus()
  }

  function onKeyDown(e){
    if (e.key === 'Enter' && !e.shiftKey){
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div style={{display:'grid',gridTemplateColumns:'260px 1fr',gap:12, height:'100%'}}>
      <aside style={{borderRight:'1px solid var(--line)', overflow:'auto'}}>
        {others.length === 0 ? (
          <div style={{padding:12, color:'var(--muted)'}}>No conversations — follow people to start chatting.</div>
        ) : others.map(u => (
          <div
            key={u.id}
            onClick={()=>{ setActiveId(u.id); setTimeout(()=>inputRef.current?.focus(), 50) }}
            style={{
              padding:8,
              cursor:'pointer',
              background: activeId===u.id?'#f6f6f6':'transparent',
              display:'flex',
              alignItems:'center',
              gap:8
            }}>
            <img className="avatar" src={u.avatar} alt={u.username} />
            <div style={{flex:1, minWidth:0}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <strong style={{whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{u.username}</strong>
                <small className="text-muted" style={{marginLeft:8, fontSize:12}}>
                  {/* example presence indicator if user has lastSeen */}
                  {u.lastSeen ? formatTime(u.lastSeen) : ''}
                </small>
              </div>
              <small className="text-muted" style={{display:'block', overflow:'hidden', textOverflow:'ellipsis'}}>{u.name}</small>
            </div>
          </div>
        ))}
      </aside>

      <section style={{display:'flex',flexDirection:'column',height:'calc(100vh - 160px)'}}>
        {/* Header for active conversation */}
        <div style={{padding:8, borderBottom:'1px solid var(--line)', display:'flex', alignItems:'center', gap:12}}>
          {activeId ? (
            <>
              <img className="avatar" src={getUser(activeId)?.avatar} alt={getUser(activeId)?.username} />
              <div>
                <div><strong>@{getUser(activeId)?.username}</strong></div>
                <small className="text-muted">{getUser(activeId)?.name}</small>
              </div>
            </>
          ) : (
            <div style={{color:'var(--muted)'}}>Select a conversation</div>
          )}
        </div>

        <div ref={containerRef} style={{flex:1, overflow:'auto', padding:12, display:'grid', gap:8, alignContent:'start', background:'#fff'}}>
          {thread.length === 0 ? (
            <div style={{margin:'auto', color:'var(--muted)'}}>No messages yet — say hello!</div>
          ) : thread.map((m, idx) => {
            const me = m.fromId === currentUser?.id
            const u = getUser(m.fromId)
            const prev = thread[idx - 1]
            const showMeta = !prev || prev.fromId !== m.fromId || ((m.createdAt || 0) - (prev.createdAt || 0)) > 1000*60*10
            return (
              <div key={m.id} style={{display:'flex', flexDirection: 'column', alignItems: me ? 'flex-end' : 'flex-start' }}>
                <div style={{display:'flex', gap:8, alignItems:'flex-end'}}>
                  {!me && showMeta && <img className="avatar" src={u?.avatar} alt={u?.username} style={{width:28, height:28}} />}
                  <div style={{background: me?'#e7f3ff':'#f2f2f2', padding:'8px 12px', borderRadius:12, maxWidth:560, wordBreak:'break-word'}}>
                    {showMeta && !me && <div className="text-muted" style={{marginBottom:4, fontSize:12}}>@{u?.username}</div>}
                    <div style={{whiteSpace:'pre-wrap'}}>{m.text}</div>
                    <div style={{textAlign:'right', fontSize:11, color:'var(--muted)', marginTop:6}}>{formatTime(m.createdAt)}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <form onSubmit={(e)=>{ e.preventDefault(); handleSend() }} className="flex" style={{padding:8, borderTop:'1px solid var(--line)'}}>
          <input
            ref={inputRef}
            className="input"
            placeholder={activeId ? "Message..." : "Select a conversation"}
            value={text}
            onChange={e=>setText(e.target.value)}
            onKeyDown={onKeyDown}
            disabled={!activeId}
            aria-disabled={!activeId}
            style={{flex:1}}
          />
          <button className="btn" disabled={!text.trim() || !activeId}>Send</button>
        </form>
      </section>
    </div>
  )
}
