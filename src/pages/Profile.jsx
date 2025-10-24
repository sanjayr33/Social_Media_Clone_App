import { useParams } from 'react-router-dom'
import { useStore } from '../state/store.js'
import { FiSettings, FiGrid, FiBookmark, FiTag } from 'react-icons/fi'

export default function Profile(){
  const { username } = useParams()
  const { getUserByUsername, getUserPosts, currentUser, follow, unfollow } = useStore()
  const user = getUserByUsername(username)
  const posts = user ? getUserPosts(user.id) : []
  if (!user) return <div>User not found</div>

  const isMe = currentUser?.id === user.id
  const isFollowing = !!currentUser && (currentUser.following||[]).includes(user.id)

  return (
    <div>
      {/* Header */}
      <div className="profile-header">
        <img className="profile-avatar" src={user.avatar} alt={user.username} />
        <div>
          <div className="flex space-between" style={{alignItems:'center'}}>
            <div className="profile-username">_{user.username}_</div>
            <div className="profile-actions">
              {isMe ? (
                <>
                  <button className="btn ghost">Edit profile</button>
                  <button className="btn ghost">View archive</button>
                  <button className="btn ghost" aria-label="Settings"><FiSettings /></button>
                </>
              ) : (
                isFollowing
                  ? <button className="btn ghost" onClick={()=>unfollow(user.id)}>Unfollow</button>
                  : <button className="btn" onClick={()=>follow(user.id)}>Follow</button>
              )}
            </div>
          </div>
          <div className="profile-stats" style={{marginTop:16}}>
            <div><strong>{posts.length}</strong> posts</div>
            <div><strong>{user.followers?.length||0}</strong> followers</div>
            <div><strong>{user.following?.length||0}</strong> following</div>
          </div>
          <div style={{marginTop:12}}>
            <strong>{user.name}</strong>
            <div className="text-muted">{user.bio}</div>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className="highlights">
        <div className="highlight">
          <div className="circle"><span style={{fontSize:28}}>+</span></div>
          <small className="text-muted">New</small>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <div className="tab active"><FiGrid /> Posts</div>
        <div className="tab"><FiBookmark /> Saved</div>
        <div className="tab"><FiTag /> Tagged</div>
      </div>

      {/* Grid */}
      <div style={{marginTop:4}} className="grid">
        {posts.map(p => <img key={p.id} src={p.image} alt="post" />)}
      </div>
    </div>
  )
}
