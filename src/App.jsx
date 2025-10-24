import React, { useEffect, Suspense, lazy } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import TopNav from './components/TopNav.jsx'
import BottomNav from './components/BottomNav.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import Spinner from './components/Spinner.jsx'
import { useStore } from './state/store.js'

// Lazy-loaded pages for better performance
const Home = lazy(() => import('./pages/Home.jsx'))
const Explore = lazy(() => import('./pages/Explore.jsx'))
const Create = lazy(() => import('./pages/Create.jsx'))
const Profile = lazy(() => import('./pages/Profile.jsx'))
const Inbox = lazy(() => import('./pages/Inbox.jsx'))
const Login = lazy(() => import('./pages/Login.jsx'))
const Notifications = lazy(() => import('./pages/Notifications.jsx'))
const Search = lazy(() => import('./pages/Search.jsx'))
const Post = lazy(() => import('./pages/Post.jsx'))

export default function App() {
  const { currentUser, theme } = useStore()
  const location = useLocation()
  const isAuthRoute = location.pathname === '/login'

  useEffect(() => {
    document.body.classList.remove('dark', 'light')
    document.body.classList.add(theme === 'dark' ? 'dark' : 'light')
  }, [theme])

  return (
    <div className="app">
      {!isAuthRoute && <TopNav />}
      <main className="main">
        <ErrorBoundary>
          <Suspense fallback={<Spinner />}>
            <Routes>
              <Route path="/" element={currentUser ? <Home /> : <Navigate to="/login" replace />} />
              <Route path="/explore" element={<RequireAuth><Explore /></RequireAuth>} />
              <Route path="/create" element={<RequireAuth><Create /></RequireAuth>} />
              <Route path="/inbox" element={<RequireAuth><Inbox /></RequireAuth>} />
              <Route path="/notifications" element={<RequireAuth><Notifications /></RequireAuth>} />
              <Route path="/search" element={<RequireAuth><Search /></RequireAuth>} />
              <Route path="/p/:postId" element={<RequireAuth><Post /></RequireAuth>} />
              <Route path="/u/:username" element={<RequireAuth><Profile /></RequireAuth>} />
              <Route path="/login" element={<Login />} />
              <Route path="*" element={<Navigate to={currentUser ? '/' : '/login'} replace />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      {!isAuthRoute && <BottomNav />}
    </div>
  )
}

function RequireAuth({ children }) {
  const { currentUser } = useStore()
  if (!currentUser) return <Navigate to="/login" replace />
  return children
}
