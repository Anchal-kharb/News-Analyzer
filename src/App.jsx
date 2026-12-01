import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Dashboard from './pages/Dashboard'
import Explore from './pages/Explore'
import KnowledgeMap from './pages/KnowledgeMap'
import NewsDetail from './pages/NewsDetail'
import Saved from './pages/Saved'
import Preparation from './pages/Preparation'
import Profile from './pages/Profile'
import Daily from './pages/Daily'
import Weekly from './pages/Weekly'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/knowledge-map" element={<KnowledgeMap />} />
          <Route path="/knowledge-map/:articleId" element={<KnowledgeMap />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/preparation" element={<Preparation />} />
          <Route path="/daily" element={<Daily />} />
          <Route path="/weekly" element={<Weekly />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
