import { useStore } from '../state/store.js'

export default function StoryBar() {
  const { stories, getUser, timeAgo } = useStore()
  const items = stories
    .slice()
    .sort((a, b) => b.createdAt - a.createdAt)

  return (
    <div className="storybar" aria-label="Stories">
      {items.map((s) => {
        const u = getUser(s.userId)
        return (
          <div className="story" key={s.id} title={`${u?.username} • ${timeAgo(s.createdAt)}`}>
            <div className="ring">
              <img src={u?.avatar} alt={u?.username || 'story'} loading="lazy" />
            </div>
            <span className="meta-small">{u?.username}</span>
          </div>
        )
      })}
    </div>
  )
}
