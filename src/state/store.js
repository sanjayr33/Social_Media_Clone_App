import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'
import { formatDistanceToNow } from 'date-fns'

const seedUsers = [
  { id: 'u1', username: 'Sanjay_R', name: 'Sanjay R', avatar: 'https://thepicturesdp.in/wp-content/uploads/2025/08/whatsapp-dp-pic-25.jpg', bio: 'Personal blog', followers: ['u2','u2','u3','u4','u5'], following: ['u2','u3'] },
  { id: 'u2', username: 'softlywoven', name: 'User One', avatar: 'https://i.pinimg.com/736x/23/01/3d/23013d2a9def98e427f22890c88c4c15.jpg', bio: 'Building cool stuff', followers: ['u1'], following: ['u1'] },
  { id: 'u3', username: 'mystery_man', name: 'Arti', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdZVhQTDndXEMr4Bf4sQNJnuDmJ_rvw3kJSQ&s', bio: 'Illustrator • Coffee', followers: ['u1'], following: ['u1'] },
  { id: 'u4', username: 'bold_boss', name: 'Kiran', avatar: 'https://wallpapers.com/images/hd/whatsapp-dp-man-in-cap-ucw3kyzqvvuadj33.jpg', bio: 'Wanderlust ✈️', followers: ['u1'], following: ['u1'] },
  { id: 'u5', username: 'lavendermilk', name: 'Riya', avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaQGSWimgn6CcPsSpgwlP0YYHTOU5EAO5HVQ&s', bio: 'Lift • Run • Repeat', followers: ['u1'], following: ['u1'] },
]

const seedPosts = [

  { id: 'p1', userId: 'u2', image: 'https://i.pinimg.com/736x/5f/45/bd/5f45bdaba58dd61073df9b0f1b2c4782.jpg', caption: 'Sunny vibes', likes: ['u1'], comments: [{ id: 'c1', userId: 'u1', text: 'Nice!', createdAt: Date.now()-1000*60*60 }], createdAt: Date.now()-1000*60*60*6 },
  { id: 'p1', userId: 'u2', image: 'https://i.pinimg.com/236x/4e/7f/09/4e7f0937e54b0bb191c26949a8a239d7.jpg', caption: 'Sunny vibes', likes: ['u1'], comments: [{ id: 'c1', userId: 'u1', text: 'Nice!', createdAt: Date.now()-1000*60*60 }], createdAt: Date.now()-1000*60*60*6 },
  { id: 'p2', userId: 'u1', image: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?q=80&w=1200&auto=format&fit=crop', caption: 'City lights', likes: ['u2'], comments: [], createdAt: Date.now()-1000*60*60*24 }
]

const seedStories = [
  { id: 's1', userId: 'u1', image: 'https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?q=80&w=600&auto=format&fit=crop', createdAt: Date.now()-1000*60*30 },
  { id: 's2', userId: 'u2', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=600&auto=format&fit=crop', createdAt: Date.now()-1000*60*50 },
  { id: 's3', userId: 'u3', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=600&auto=format&fit=crop', createdAt: Date.now()-1000*60*80 },
  { id: 's4', userId: 'u4', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=600&auto=format&fit=crop', createdAt: Date.now()-1000*60*120 },
  { id: 's5', userId: 'u5', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600&auto=format&fit=crop', createdAt: Date.now()-1000*60*20 },
]

export const useStore = create(persist((set, get) => ({
  users: seedUsers,
  posts: seedPosts,
  stories: seedStories,
  messages: [], // {id, fromId, toId, text, createdAt}
  notifications: [], // {id, type, actorId, targetId, createdAt, read}
  currentUser: seedUsers[0],
  theme: 'light',

  // helpers
  timeAgo: (ts) => formatDistanceToNow(new Date(ts), { addSuffix: true }),
  getUser: (id) => get().users.find(u => u.id === id),
  getUserByUsername: (username) => get().users.find(u => u.username.toLowerCase() === username.toLowerCase()),
  getUserPosts: (userId) => get().posts.filter(p => p.userId === userId),

  // auth
  login: (username) => {
    const u = get().getUserByUsername(username)
    if (u) set({ currentUser: u })
    return !!u
  },
  logout: () => set({ currentUser: null }),

  // theme
  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set(state => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

  // social
  toggleLike: (postId) => set(state => {
    const { currentUser } = state
    if (!currentUser) return {}
    const posts = state.posts.map(p => {
      if (p.id !== postId) return p
      const liked = p.likes.includes(currentUser.id)
      const likes = liked ? p.likes.filter(id => id !== currentUser.id) : [...p.likes, currentUser.id]
      return { ...p, likes }
    })
    return { posts }
  }),
  addComment: (postId, text) => set(state => {
    const { currentUser } = state
    if (!currentUser || !text.trim()) return {}
    const comment = { id: uuidv4(), userId: currentUser.id, text, createdAt: Date.now() }
    const posts = state.posts.map(p => p.id === postId ? { ...p, comments: [...p.comments, comment] } : p)
    return { posts }
  }),
  follow: (userId) => set(state => {
    const { currentUser } = state
    if (!currentUser || currentUser.id === userId) return {}
    const users = state.users.map(u => {
      if (u.id === currentUser.id) return { ...u, following: Array.from(new Set([...(u.following||[]), userId])) }
      if (u.id === userId) return { ...u, followers: Array.from(new Set([...(u.followers||[]), currentUser.id])) }
      return u
    })
    return { users }
  }),
  unfollow: (userId) => set(state => {
    const { currentUser } = state
    if (!currentUser || currentUser.id === userId) return {}
    const users = state.users.map(u => {
      if (u.id === currentUser.id) return { ...u, following: (u.following||[]).filter(id => id !== userId) }
      if (u.id === userId) return { ...u, followers: (u.followers||[]).filter(id => id !== currentUser.id) }
      return u
    })
    return { users }
  }),

  // posts
  createPost: (image, caption) => set(state => {
    const { currentUser } = state
    if (!currentUser) return {}
    const post = { id: uuidv4(), userId: currentUser.id, image, caption, likes: [], comments: [], createdAt: Date.now() }
    return { posts: [post, ...state.posts] }
  }),

  // messages
  sendMessage: (toId, text) => set(state => {
    const { currentUser } = state
    if (!currentUser || !text.trim()) return {}
    const msg = { id: uuidv4(), fromId: currentUser.id, toId, text, createdAt: Date.now() }
    return { messages: [...state.messages, msg] }
  }),

}), { name: 'ig-clone' }))
