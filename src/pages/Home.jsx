import React from 'react'
import { useStore } from '../state/store.js'
import StoryBar from '../components/StoryBar.jsx'
import PostCard from '../components/PostCard.jsx'

export default function Home() {
  const { posts, currentUser } = useStore()
  const feed = posts.slice().sort((a, b) => b.createdAt - a.createdAt)

  return (
    <div>
      <h1 style={{ display: 'none' }}>Home</h1>
      <p className="text-muted" style={{ margin: '8px 0' }}>
        {currentUser ? `Welcome, ${currentUser.username}` : 'Welcome to Instagram Clone'}
      </p>
      <StoryBar />
      <div className="feed" role="feed">
        {feed.length === 0 ? (
          <div className="card center" style={{ minHeight: 160 }}>No posts yet</div>
        ) : (
          feed.map((p) => <PostCard key={p.id} post={p} />)
        )}
      </div>
    </div>
  )
}
